import React from 'react'
import styled from 'styled-components'

const Div = styled.div`
  font-size: 11px;
  color: gray;
`

export const CheckboxDescription = ({children}) => (
  <Div>{children}</Div>
)