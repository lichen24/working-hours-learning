import { StatusCodes } from 'http-status-codes'

export class RequestError extends Error {
  status: number
  error: unknown

  constructor(status: StatusCodes, message: string, error?: unknown) {
    super(`${RequestError.getKaomoji(status)} - ${message}`)
    this.status = status
    this.error = error
  }

  private static getKaomoji(status: StatusCodes) {
    switch (status) {
      // Error codes 100s
      case StatusCodes.CONTINUE:
        return '( ・_・)ノ'
      case StatusCodes.SWITCHING_PROTOCOLS:
        return '(ノ^_^)ノ'
      case StatusCodes.PROCESSING:
        return '(๑•̀ㅂ•́)و✧'
      case StatusCodes.EARLY_HINTS:
        return '( ͡° ͜ʖ ͡°)'

      // Error codes 200s
      case StatusCodes.OK:
        return '٩(◕‿◕｡)۶'
      case StatusCodes.CREATED:
        return '(✿◠‿◠)'
      case StatusCodes.ACCEPTED:
        return '(^_^)'
      case StatusCodes.NON_AUTHORITATIVE_INFORMATION:
        return '(¬_¬)'
      case StatusCodes.NO_CONTENT:
        return '(ノಠ益ಠ)ノ彡'
      case StatusCodes.RESET_CONTENT:
        return '(・_・)ノ'
      case StatusCodes.PARTIAL_CONTENT:
        return '(^_^;)'
      case StatusCodes.MULTI_STATUS:
        return '( ˘_˘)ノ'

      // Error codes 300s
      case StatusCodes.MULTIPLE_CHOICES:
        return '＼(º □ º l|l)/'
      case StatusCodes.MOVED_PERMANENTLY:
        return '（￣へ￣）'
      case StatusCodes.MOVED_TEMPORARILY:
        return '(￣ω￣)'
      case StatusCodes.SEE_OTHER:
        return '(´ー`)'
      case StatusCodes.NOT_MODIFIED:
        return '┐(￣ヘ￣)┌'
      case StatusCodes.TEMPORARY_REDIRECT:
        return '(^_~)'
      case StatusCodes.PERMANENT_REDIRECT:
        return '(^_^)'

      // Error Codes 400s
      case StatusCodes.BAD_REQUEST:
        return '(＞_＜)'
      case StatusCodes.UNAUTHORIZED:
        return '(¬､¬)'
      case StatusCodes.PAYMENT_REQUIRED:
        return '（；¬＿¬)'
      case StatusCodes.FORBIDDEN:
        return '( ಠ_ಠ)'
      case StatusCodes.NOT_FOUND:
        return '(╯︵╰,)'
      case StatusCodes.METHOD_NOT_ALLOWED:
        return "┐('～`;)┌"
      case StatusCodes.NOT_ACCEPTABLE:
        return '┐(´д｀)┌'
      case StatusCodes.PROXY_AUTHENTICATION_REQUIRED:
        return '(* ￣︿￣)'
      case StatusCodes.REQUEST_TIMEOUT:
        return '(」ﾟヘﾟ)」'
      case StatusCodes.CONFLICT:
        return '(¬_¬")'
      case StatusCodes.GONE:
        return '(×_×;）'
      case StatusCodes.LENGTH_REQUIRED:
        return '(T_T)'
      case StatusCodes.PRECONDITION_FAILED:
        return '｡゜(｀Д´)゜｡'
      case StatusCodes.REQUEST_TOO_LONG:
        return '(¬д¬。)'
      case StatusCodes.REQUEST_URI_TOO_LONG:
        return '(ノಠ益ಠ)ノ'
      case StatusCodes.UNSUPPORTED_MEDIA_TYPE:
        return '(´･_･`)'
      case StatusCodes.REQUESTED_RANGE_NOT_SATISFIABLE:
        return '(¬､¬)'
      case StatusCodes.EXPECTATION_FAILED:
        return '( ¬_¬)'
      case StatusCodes.IM_A_TEAPOT:
        return 'ヽ(‘ ∇‘ )ノ'
      case StatusCodes.MISDIRECTED_REQUEST:
        return '（。_°☆)'
      case StatusCodes.UNPROCESSABLE_ENTITY:
        return '(×_×;）'
      case StatusCodes.LOCKED:
        return '( ˘︹˘ )'
      case StatusCodes.FAILED_DEPENDENCY:
        return '( T_T)'
      case StatusCodes.UPGRADE_REQUIRED:
        return 'ヽ(。_°)ノ'
      case StatusCodes.PRECONDITION_REQUIRED:
        return '(#｀ε´#ゞ'
      case StatusCodes.TOO_MANY_REQUESTS:
        return '(︶︹︺)'

      // Error Codes 500s
      case StatusCodes.INTERNAL_SERVER_ERROR:
        return '(；一_一)'
      case StatusCodes.NOT_IMPLEMENTED:
        return '(→_→)'
      case StatusCodes.BAD_GATEWAY:
        return '(；￣Д￣）'
      case StatusCodes.SERVICE_UNAVAILABLE:
        return '(*´Д｀)'
      case StatusCodes.GATEWAY_TIMEOUT:
        return '(︶︹︺)'
      case StatusCodes.HTTP_VERSION_NOT_SUPPORTED:
        return '(￣^￣)'
      case StatusCodes.INSUFFICIENT_STORAGE:
        return '(#ﾟДﾟ)'
      case StatusCodes.NETWORK_AUTHENTICATION_REQUIRED:
        return '(´д｀)'
      default:
        return '(・_・;)'
    }
  }
}
