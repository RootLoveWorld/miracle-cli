// 初始化脚手架
// 项目名称、项目路径、项目类型、项目模板等
//const pc = require('picocolors');
import pc from 'picocolors';
import gradient from 'gradient-string';
import prompts from 'prompts';
//const prompts = require('prompts')
const init = async(name ,options) =>{
    console.log(pc.red('init project:',name,options));


const coolGradient = gradient(['green','red','pink','purple']);

const result = await prompts([{
        type: 'text',
        name: '项目名称',
        message: '请输入项目名称',
        initial: name,
      //  validate: value => value.length > 0 ? true : '项目名称不能为空'
    },
    {
        type:'text',
        name:'文件夹位置',
        message:'请输入文件夹位置',
        initial:'./'
    },
    {
        type:'select',
        name:'项目模板',
        message:'请选择项目模板',
        choices:['vue-cli3','react-cli'],
        initial:0
    }
])

// console.log(pc.green(JSON.stringify(result)))
console.log(coolGradient(JSON.stringify(result)))


}

//module.exports = exports = init;
export default init;