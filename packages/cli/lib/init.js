// 初始化脚手架
// 项目名称、项目路径、项目类型、项目模板等
//const pc = require('picocolors');
import fs,{copy} from 'fs-extra';
import path from 'path';
import { promisify } from 'util';
import pc from 'picocolors';
import gradient from 'gradient-string';
import prompts from 'prompts';
import {cloneRepo, copyTemplateFiles} from './../utils/templateUtils.js'
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const access = promisify(fs.access);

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
        choices:[{title:'vue-ts',value:'vue-ts'},{title:'react-ts',value:'react-ts'}],
        initial:0
    }
])

// console.log(pc.green(JSON.stringify(result)))
console.log(coolGradient(JSON.stringify(result)))

    // 创建目录
    const projectName = result["项目名称"]

    console.log(pc.green(projectName))

    const projectPath = path.join(process.cwd(),projectName)

    try{
        await access(projectPath);
        // 表示存在此目录
        console.log(pc.red('项目已存在，请重新输入'))
        process.exit();
    }catch (err){
        fs.mkdirSync(projectPath)
    }

    console.log(pc.green('创建目录成功',projectPath))


    // 模板 本地与远程
    const templatePath = path.join(__dirname,`../../templates/${result["项目模板"]}`)

    console.log(pc.green(templatePath))

    // 拼接模版路径
    const templatePath2 = path.resolve(__dirname,`../../templates/${result["项目模板"]}`)

    copy(templatePath2,`${process.cwd()}/${projectName}`)

    //copyTemplateFiles(templatePath,projectPath,{name,version:'1.0.0'})





}

//module.exports = exports = init;
export default init;