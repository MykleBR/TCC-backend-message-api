declare namespace Express {
  namespace Multer {
    interface File {
      bucket: string
      key: string
    }
  }
  interface User {
    id_user: string
    id_company?: string
    roles?: Array<'admin' | 'service'>
    mode: 'admin' | 'company' | 'service' | 'none'
  }
  interface Request {
    user?: User
  }
}
