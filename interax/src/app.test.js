import {render, queries, within, getByTestId} from '@testing-library/react'
import App from './App'
import React, {createElement} from 'react'

test('check the inital value of count', () =>{
    const screen = render(createElement(App, { initialValue: 0 }))
    let counter = getByTestId('counter').textContent;
    console.log('screen', screen)
})


