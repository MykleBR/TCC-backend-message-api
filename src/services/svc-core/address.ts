import { services } from '@config'
import { IAddress } from '@interfaces/address'
import { ILoginUser } from '@interfaces/login'
import authRequest from '@lib/auth-request'

const getAddress = async (address_id: string) => {
  return authRequest.get(`${services.core}/address/${address_id}`).then(({ data }) => data)
}

const createAddress = async ( data: IAddress) => {
  return authRequest.post(`${services.core}/address`, data).then(({ data }) => data)
}

const svcAddress = {
  getAddress,
  createAddress
}

export default svcAddress
