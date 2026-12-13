import apachemavenIcon from '../assets/logos/apachemaven.svg'
import cloudinaryIcon from '../assets/logos/cloudinary.svg'
import cplusplusIcon from '../assets/logos/cplusplus.svg'
import dockerIcon from '../assets/logos/docker.svg'
import fastapiIcon from '../assets/logos/fastapi.svg'
import firebaseIcon from '../assets/logos/firebase.svg'
import flaskIcon from '../assets/logos/flask.svg'
import gitIcon from '../assets/logos/git.svg'
import githubIcon from '../assets/logos/github.svg'
import javaIcon from '../assets/logos/java.svg'
import javascriptIcon from '../assets/logos/javascript.svg'
import jwtIcon from '../assets/logos/jsonwebtokens.svg'
import linuxIcon from '../assets/logos/linux.svg'
import postgresqlIcon from '../assets/logos/postgresql.svg'
import pycharmIcon from '../assets/logos/pycharm.svg'
import pythonIcon from '../assets/logos/python.svg'
import qtIcon from '../assets/logos/qt.svg'
import rIcon from '../assets/logos/r.svg'
import railwayIcon from '../assets/logos/railway.svg'
import reactIcon from '../assets/logos/react.svg'
import springbootIcon from '../assets/logos/springboot.svg'
import trelloIcon from '../assets/logos/trello.svg'
import typescriptIcon from '../assets/logos/typescript.svg'
import viteIcon from '../assets/logos/vite.svg'
import vscodeIcon from '../assets/logos/vscode.svg'

const TECH_ICONS: Record<string, string> = {
  react: reactIcon,
  'react.js': reactIcon,
  reactjs: reactIcon,
  vite: viteIcon,
  fastapi: fastapiIcon,
  'spring boot': springbootIcon,
  springboot: springbootIcon,
  flask: flaskIcon,
  postgresql: postgresqlIcon,
  postgres: postgresqlIcon,
  cloudinary: cloudinaryIcon,
  oauth2: jwtIcon,
  oauth: jwtIcon,
  jwt: jwtIcon,
  python: pythonIcon,
  java: javaIcon,
  'javascript/typescript': typescriptIcon,
  javascript: javascriptIcon,
  js: javascriptIcon,
  typescript: typescriptIcon,
  'c++': cplusplusIcon,
  cpp: cplusplusIcon,
  r: rIcon,
  railway: railwayIcon,
  firebase: firebaseIcon,
  vps: linuxIcon,
  git: gitIcon,
  github: githubIcon,
  maven: apachemavenIcon,
  'linux (ubuntu/wsl)': linuxIcon,
  linux: linuxIcon,
  ubuntu: linuxIcon,
  wsl: linuxIcon,
  qt: qtIcon,
  trello: trelloIcon,
  pycharm: pycharmIcon,
  docker: dockerIcon,
  'vs code': vscodeIcon,
  vscode: vscodeIcon,
  'visual studio code': vscodeIcon,
}

export function getTechIcon(name: string): string | undefined {
  return TECH_ICONS[name.trim().toLowerCase()] || undefined
}
