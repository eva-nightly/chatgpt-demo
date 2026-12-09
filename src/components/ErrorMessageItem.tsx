import IconRefresh from './icons/Refresh'
import type { ErrorMessage } from '@/types'

interface Props {
  data: ErrorMessage
  onRetry?: () => void
}

export default ({ data, onRetry }: Props) => {
  const isApiKeyError = () => {
    const code = String(data.code || '').toLowerCase()
    const msg = String(data.message || '').toLowerCase()
    return (
      code.includes('api_key') ||
      code.includes('apikey') ||
      code === '401' ||
      msg.includes('api key') ||
      msg.includes('apikey')
    )
  }

  return (
    <div class="my-4 px-4 py-3 border border-red/50 bg-red/10">
      {isApiKeyError() && (
        <div class="text-red mb-2 font-medium">
          The provided API key is invalid or not configured properly. Please check your API key and try again.
        </div>
      )}
      <div class="message my-2">
        <pre class="overflow-x-auto whitespace-pre-wrap break-words">
          {data.code ? `${data.code}\n${data.message}` : data.message}
        </pre>
      </div>
      {onRetry && (
        <div class="fie px-3 mb-2">
          <div onClick={onRetry} class="gpt-retry-btn border-red/50 text-red">
            <IconRefresh />
            <span>Regenerate</span>
          </div>
        </div>
      )}
    </div>
  )
}
