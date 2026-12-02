import fsExtra from 'fs-extra';
import { tmpdir } from 'node:os';
import path from 'node:path';
import clone from './clone.js';

const TEMPLATE_REPOSITORY = 'https://github.com/shelwinjue/project-cli.git';

/**
 * 从远程仓库获取指定模板，并在回调结束后清理临时文件。
 *
 * @template T
 * @param {string} templateName templates 目录下的模板名称
 * @param {(templateDirectory: string) => Promise<T>} action 使用模板执行初始化的回调
 * @returns {Promise<T>}
 */
export async function withRemoteTemplate(templateName, action) {
  const temporaryDirectory = await fsExtra.mkdtemp(
    path.join(tmpdir(), 'project-cli-template-')
  );
  const repositoryDirectory = path.join(temporaryDirectory, 'repository');

  try {
    await clone(`direct:${TEMPLATE_REPOSITORY}`, repositoryDirectory, {
      clone: true
    });

    const templateDirectory = path.join(
      repositoryDirectory,
      'templates',
      templateName
    );
    const templateExists = await fsExtra.pathExists(templateDirectory);
    if (!templateExists) {
      throw new Error(`项目模板不存在：${templateName}`);
    }

    return await action(templateDirectory);
  } finally {
    await fsExtra.remove(temporaryDirectory);
  }
}
