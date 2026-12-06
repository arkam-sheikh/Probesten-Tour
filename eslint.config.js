import js from '@eslint/js'
import react from 'eslint-plugin-react'
import globals from 'globals'

export default [
  { ignores: ['dist/**','node_modules/**','.node/**','public/**'] },
  { files: ['src/**/*.{js,jsx}', 'server/**/*.js','scripts/**/*.mjs','tests/**/*.mjs','vite.config.js'],
    languageOptions: { ecmaVersion: 'latest', sourceType:'module', parserOptions:{ecmaFeatures:{jsx:true}}, globals:{...globals.browser,...globals.node} },
    plugins:{react},
    rules:{...js.configs.recommended.rules,'react/jsx-uses-react':'error','react/jsx-uses-vars':'error'}
  }
]
