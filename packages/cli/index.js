// 导出
//const args = process.argv
// 参数
// 1.直接获取参数,数组列表，可以进行格式化
//console.log(args);

// 2.commander
import {Command} from 'commander';

const program = new Command();

console.log(program)

export function runCLI(){
    program.parse(process.argv);
}


//console.log(program.args)


