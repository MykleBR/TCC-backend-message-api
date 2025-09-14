import { api, services } from '@config'
import { LoginType } from '@interfaces/login'
import { UserRole } from '@interfaces/user'
import clsService from '@services/cls'
import axios, { AxiosRequestConfig } from 'axios'
import { randomUUID } from 'crypto'
import deepmerge from 'deepmerge'

let token, expiration

const getToken = async () => {
  if (!expiration || expiration < Date.now()) {
    const {
      data: { access_token, expires_in },
    } = await axios.post(`${services.auth}/auth/signin`, {
      username: api.username,
      password: api.password,
      role: UserRole.SERVICE,
      mode: LoginType.SERVICE,
    })

    token = access_token
    expiration = Date.now() + expires_in - 10000
  }

  return token
}

const prepareHeaders = async (config: AxiosRequestConfig = {}) =>
  deepmerge<AxiosRequestConfig>(config, {
    headers: {
      authorization: `Bearer ${await getToken()}`,
      __transaction: clsService.getValue('__transaction') ?? randomUUID(),
    },
  })

const get = async <T>(url: string, config: AxiosRequestConfig = {}) => axios.get<T>(url, await prepareHeaders(config))
const post = async <T>(url: string, data: any, config: AxiosRequestConfig = {}) =>
  axios.post<T>(url, data, await prepareHeaders(config))
const put = async <T>(url: string, data: any, config: AxiosRequestConfig = {}) =>
  axios.put<T>(url, data, await prepareHeaders(config))
const patch = async <T>(url: string, data: any, config: AxiosRequestConfig = {}) =>
  axios.patch<T>(url, data, await prepareHeaders(config))
const _delete = async <T>(url: string, config: AxiosRequestConfig = {}) =>
  axios.delete<T>(url, await prepareHeaders(config))

const authRequest = { get, post, put, patch, delete: _delete }

export default authRequest
