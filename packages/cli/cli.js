

//const {program} = require('commander');
const packageJson = require('./package.json');
const { Command } = require('commander');
const program = new Command();

program.name('miracle').description('Miracle 命令行工具').version(packageJson.version);


program.command('init').
arguments('<project-name>', '项目名称').
description('初始化项目').
option('-t, --template <template>','项目模板').
action((name, options) => {
    require('./lib/init')(name,options)  //cms.js
})


program.parse();