import React from 'react'

export default function HomeAction({ href, onAction, children, ...props }) {
  return href ? <a href={href} {...props}>{children}</a>
    : <button type="button" onClick={onAction} {...props}>{children}</button>
}
