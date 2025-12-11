import React from 'react'

const Regex = () => {
    let pattern = /test/ ;
    let input = "the testing"
    const matches = input.match(pattern)
    let didMatch = pattern.test(input)
    console.log(didMatch,matches)
    const patterns = /[a-z]/;
    const inputs = '         d   33#@! f A';
    const didmatches =patterns.test(inputs)
    console.log(didmatches)
    const vari = /[a-f]+[0-5]/;
    const inp = 'a ab2 2 41'
    const match = vari.test(inp)
    console.log(match)
    
  return (
    <>
    </>
  )
}

export default Regex