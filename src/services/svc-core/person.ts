import { services } from '@config'
import { IPerson } from '@interfaces/person'
import authRequest from '@lib/auth-request'

const getPerson = async (person_id: string) => {
  return authRequest.get(`${services.core}/person/${person_id}`).then(({ data }) => data)
}

const createPerson = async ( data: IPerson) => {
  return authRequest.post(`${services.core}/person`, data).then(({ data }) => data)
}

const removePerson = async (person_id: string) => {
  return authRequest.delete(`${services.core}/person/${person_id}`).then(({ data }) => data)
}

const svcPerson = {
    getPerson,
    createPerson,
    removePerson
}

export default svcPerson
