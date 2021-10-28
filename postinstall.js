const pckg = require('@amcharts/amcharts4/package.json')
const { resolve } = require('path')

const destination = resolve(__dirname, './node_modules/@amcharts/amcharts4'),

pckg['type'] = 'module'