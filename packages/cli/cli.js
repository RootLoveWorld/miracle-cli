import packageJson from './package.json' with {type: "json"};
import {Command} from 'commander'

const program = new Command();

program.name('miracle').description('Miracle 命令行工具').version(packageJson.version);

program.command('init')
  .arguments('<project-name>', '项目名称')
  .description('初始化项目')
  .option('-t, --template <template>', '项目模板')
  .action((name, options) => {
    try {
      import('./lib/init.js').then(module => {
        module.default(name, options);
      }).catch(err => {
        console.error('加载初始化模块失败:', err);
      });
    } catch (err) {
      console.error('执行初始化命令时发生错误:', err);
    }
  });

program.parse();