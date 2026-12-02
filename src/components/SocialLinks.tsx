import { Tooltip } from 'antd'
import { socialList } from './socialList'


export default function SocialLinks({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <ul className={`social social--${size}`}>
      {socialList.map(({ key, label, icon: Icon, href }) => (
        <li key={key}>
          <Tooltip title={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={`social__btn social__btn--${key}`}
            >
              <Icon />
            </a>
          </Tooltip>
        </li>
      ))}
    </ul>
  )
}
