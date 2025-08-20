import fs from 'fs-extra';
import path from 'path';
import handlebars from 'handlebars';
import {exec} from 'child_process';
import {promisify} from 'util';

const execPromise = promisify(exec);

/**
 * 克隆远程仓库
 * @param {string} repoUrl - 仓库地址
 * @param {string} targetPath - 目标路径
 * @returns {Promise<void>}
 */
export async function cloneRepo(repoUrl, targetPath) {
  try {
    const { stdout, stderr } = await execPromise(`git clone ${repoUrl} ${targetPath}`);
    if (stderr) {
      throw new Error(stderr);
    }
    return stdout;
  } catch (error) {
    throw new Error(`克隆仓库失败: ${error.message}`);
  }
}

/**
 * 复制模板文件
 * @param {string} templatePath - 模板路径
 * @param {string} targetPath - 目标路径
 * @param {object} data - 模板数据
 * @returns {Promise<void>}
 */
export async function copyTemplateFiles(templatePath, targetPath, data = {}) {
  try {
    // 确保目标目录存在
    await fs.ensureDir(targetPath);
    
    // 读取模板目录中的所有文件
    const files = await fs.readdir(templatePath);
    
    for (const file of files) {
      const srcPath = path.join(templatePath, file);
      const destPath = path.join(targetPath, file);
      
      const stat = await fs.stat(srcPath);
      
      if (stat.isDirectory()) {
        // 递归复制目录
        await copyTemplateFiles(srcPath, destPath, data);
      } else if (file.endsWith('.hbs') || file.endsWith('.handlebars')) {
        // 处理模板文件
        const content = await fs.readFile(srcPath, 'utf8');
        const template = handlebars.compile(content);
        const result = template(data);
        const destFile = destPath.replace(/\.(hbs|handlebars)$/, '');
        await fs.writeFile(destFile, result, 'utf8');
      } else {
        // 直接复制普通文件
        await fs.copyFile(srcPath, destPath);
      }
    }
  } catch (error) {
    throw new Error(`复制模板文件失败: ${error.message}`);
  }
}
