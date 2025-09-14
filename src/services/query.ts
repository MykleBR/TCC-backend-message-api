import { Association, FindAndCountOptions, FindOptions, IncludeOptions, Op } from 'sequelize'

export type IFindOptions = FindOptions | FindAndCountOptions

/**
 * Formata um objeto como um objeto de query do Sequelize
 * @param {*} model Nome do model
 * @param {*} params req.query
 */
export const initToQuery = (sequelize) =>
  function toQuery(model: string, params: any = {}): IFindOptions {
    const query: IFindOptions = { where: {}, distinct: true, transaction: params ? params.transaction : undefined }
    delete params.transaction

    const not_processed: { [key: string]: any } = {}

    const _model = sequelize.model(model)

    const model_is_defined = sequelize.isDefined(model)

    for (const param in params) {
      if (params[param] && params[param].toString().length > 0) {
        switch (param) {
          case 'offset': // Números inteiros
          case 'limit':
            query[param] = parseInt(params[param])
            break
          case 'order': // Nome dos campos a serem pesquisados
            query[param] = params[param].split(',').map((d: string) => d.split(' '))
            break
          case 'group':
          case 'attributes':
            query[param] = params[param].split(',')
            break
          case 'returning':
          case 'required':
          case 'distinct':
          case 'raw': // Boolean
            query[param] = params[param] === 'true'
            break
          case 'include': {
            // Array dos Models
            const includes: IncludeOptions[] = []

            for (const modelNames of params[param].split(',')) {
              let _root: IncludeOptions[] = includes,
                parent
              const names = modelNames.split('.')

              for (const [idx, modelName] of names.entries()) {
                let result = _root.find(
                  (modelObj) =>
                    (model_is_defined && modelObj.model == _model) ||
                    (modelObj.association &&
                      ((modelObj.association as Association).as == modelName ||
                        (modelObj.association as Association).target.name == modelName)),
                )

                // if (!db[modelName] && !(_root.model && _root.model[modelName]) && !(db[model][modelName])) {
                // 	break;
                // }

                if (!result) {
                  if (idx == 0 && model_is_defined && _model.associations[modelName]) {
                    result = { association: _model.associations[modelName], as: modelName, include: [] }
                  } else if (idx > 0 && parent) {
                    if (parent.model && parent.model.associations[modelName]) {
                      result = { association: parent.model.associations[modelName], as: modelName, include: [] }
                    } else if (parent.association && parent.association.target.associations[modelName]) {
                      result = {
                        association: parent.association.target.associations[modelName],
                        as: modelName,
                        include: [],
                      }
                    }
                  } else if (model_is_defined) {
                    result = { model: _model, include: [] }
                  }

                  if (result) _root.push(result)
                }

                if (result && result.include) {
                  _root = result.include as IncludeOptions[]
                  parent = result
                } else break
              }
            }

            query[param] = includes
            break
          }
          default:
            {
              if (!query.where) query.where = {}

              const attrs = param.split(`.`)

              // Montar de acordo com os atributos do Model
              if (_model.getAttributes()[attrs[0]]) {
                switch (_model.getAttributes()[attrs[0]].type.constructor.name) {
                  case 'BIGINT':
                  case 'INTEGER':
                    query.where[attrs[0]] = {
                      [Op.in]: (['number', 'string'].includes(typeof params[param])
                        ? `${params[param]}`.split(',')
                        : params[param]
                      ).map((value) => parseInt(value)),
                    }
                    break
                  case 'FLOAT':
                    query.where[attrs[0]] = params[param].split(',').map((value) => parseFloat(value))
                    break
                  case 'STRING':
                  case 'UUID':
                    query.where[attrs[0]] = {
                      [attrs.length > 1 ? Op[attrs[1]] : typeof params[param] == 'object' ? Op.in : Op.eq]:
                        params[param],
                    }
                    break
                  case 'BOOLEAN':
                    query.where[attrs[0]] = params[param] == 'true'
                    break
                  case 'ENUM':
                    query.where[attrs[0]] = {
                      [attrs.length > 1 ? Op[attrs[1]] : Op.in]:
                        typeof params[param] == 'string' ? params[param].split(',') : params[param],
                    }
                    break
                  case 'DATE':
                  case 'DATEONLY':
                    query.where[attrs[0]] =
                      attrs.length > 1
                        ? { ...(query.where[attrs[0]] ?? {}), [Op[attrs[1]]]: Date.parse(params[param]) }
                        : Date.parse(params[param])
                    break
                }
              } else {
                switch (attrs[0]) {
                  case 'dataref':
                    if (_model.getAttributes()[params[attrs[0]]]) {
                      if (params['dataini'] || params['datafim']) {
                        query.where[params[attrs[0]]] = {}
                        if (params['dataini'])
                          query.where[params[attrs[0]]][Op.gte] = new Date(Date.parse(params['dataini']))
                        if (params['datafim'])
                          query.where[params[attrs[0]]][Op.lte] = new Date(Date.parse(params['datafim']))
                      }
                    }
                    break
                  case 'orValue':
                    break
                  case 'orKeys':
                    let or: any[] = []
                    let value = params[`orValue`]

                    for (let key of params[attrs[0]].split(`,`)) {
                      let ops = key.split(`.`)
                      if (sequelize.isDefined(model) && sequelize.models[model]?.getAttributes()[ops[0]])
                        or.push({ [ops[0]]: { [Op[ops[1] || `iLike`]]: value } })
                    }
                    Object.assign(query.where, { [Op.or]: or })
                    break
                  default:
                    not_processed[attrs.join(`.`)] = params[attrs.join(`.`)]
                }
              }
            }
            break
        }
      }
    }

    // Processar o que restou da query que não foi possível atribuir pelos parâmetros padrões
    for (const param in not_processed) {
      // Pode ser um parâmetro para o include...
      const opts = param.split('.')

      if (opts.length >= 1 && query.include) {
        let _include_root: any = query,
          last_param

        // Entrar nos includes...
        for (const opt of opts.slice(0, -1)) {
          const inc = _include_root.include?.find(
            (include) =>
              (include.model && include.model.name == opt) ||
              include.as == opt ||
              include.association.target.name == opt,
          )
          if (inc) _include_root = inc
          else break
          last_param = opt
        }

        if (_include_root && _include_root != query) {
          const _include_query = toQuery(
            _include_root.model ? _include_root.model.name : _include_root.association.target.name,
            { [opts.slice(opts.indexOf(last_param) + 1).join('.')]: not_processed[param] },
          )

          for (const _param in _include_query)
            if (
              _include_query[_param] &&
              ((typeof _include_query[_param] == 'object' && Object.keys(_include_query[_param]).length > 0) ||
                typeof _include_query[_param] != 'object')
            )
              _include_root[_param] = Object.assign(_include_query[_param], _include_root[_param])
        }

        delete not_processed[param]
      }
    }

    if (Object.keys(not_processed).length > 0) throw `Unprocessed filters`

    return query
  }

/**
 * Merges the query options
 * @param {*} fixed Param that will receive all parameters of the out object
 * @param {*} outChanges Query generated from a query
 */
export function merge(fixed: IFindOptions, outChanges: IFindOptions = {}) {
  const query = Object.assign({}, fixed)

  for (const param in outChanges) {
    switch (param) {
      case 'offset': // Números inteiros
      case 'limit':
      case 'order': // Nome dos campos a serem pesquisados
      case 'returning':
      case 'distinct':
      case 'required':
      case 'searchPath':
      case 'attributes':
        query[param] = outChanges[param] as any
        break
      default:
    }
  }

  if (!query.include && outChanges.include) {
    query.include = outChanges.include
  } else if (query.include && outChanges.include) {
    for (const association of outChanges.include as IncludeOptions[]) {
      const foundAssociation = (query.include as IncludeOptions[]).find(
        (assoc) =>
          (assoc.as && association.as && assoc.as == association.as) ||
          (assoc.model && association.model && assoc.model.name == association.model.name),
      )

      if (!foundAssociation) (query.include as IncludeOptions[]).push(association)
    }
  }

  if (!query.where && outChanges.where) {
    query.where = outChanges.where
  } else if (query.where && outChanges.where) {
    Object.assign(query.where, outChanges.where)
  }

  return query
}
