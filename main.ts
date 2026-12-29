import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input').toString().replace(/in$/
,'out'), readFileSync('/input/' + readdirSync('/input')).toString().replace(/([^\n])([^\n])/ug,'$2$1'))