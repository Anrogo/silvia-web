// Lists every "[PENDIENTE ...]" placeholder still present in the editable content
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const roots = ['src/data', 'src/content', 'public/admin'];
const found = [];

const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(md|json|ya?ml)$/.test(name)) {
      readFileSync(path, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          for (const match of line.matchAll(/\[?PENDIENTE[^\]\n]*\]?/g)) {
            found.push(`${relative('.', path)}:${i + 1}  ${match[0]}`);
          }
        });
    }
  }
};

roots.forEach(walk);
console.log(found.length ? found.join('\n') : 'No quedan datos pendientes.');
console.log(`\nTotal: ${found.length}`);
