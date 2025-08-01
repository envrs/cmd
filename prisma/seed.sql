-- Insert sample workflows
INSERT INTO workflows (id, name, slug, description, command, tags, category, author, featured, views, likes, created_at, updated_at) VALUES
('clw1a2b3c4d5e6f7g8h9i0j1', 'Git Status Check', 'git-status-check', 'Check the current status of your git repository', 'git status', ARRAY['git', 'version-control'], 'Development', 'gitmaster', true, 1250, 89, NOW(), NOW()),
('clw2b3c4d5e6f7g8h9i0j1k2', 'Docker Container List', 'docker-container-list', 'List all running Docker containers', 'docker ps', ARRAY['docker', 'containers'], 'DevOps', 'dockerpro', true, 980, 67, NOW(), NOW()),
('clw3c4d5e6f7g8h9i0j1k2l3', 'NPM Install Dependencies', 'npm-install-dependencies', 'Install all dependencies from package.json', 'npm install', ARRAY['npm', 'node', 'javascript'], 'Development', 'jsdev', false, 756, 45, NOW(), NOW()),
('clw4d5e6f7g8h9i0j1k2l3m4', 'Find Large Files', 'find-large-files', 'Find files larger than 100MB in current directory', 'find . -type f -size +100M', ARRAY['find', 'filesystem', 'cleanup'], 'System', 'sysadmin', false, 432, 23, NOW(), NOW()),
('clw5e6f7g8h9i0j1k2l3m4n5', 'Kill Process by Port', 'kill-process-by-port', 'Kill process running on specific port', 'lsof -ti:3000 | xargs kill -9', ARRAY['process', 'port', 'kill'], 'System', 'devops', true, 1100, 78, NOW(), NOW());

-- Insert sample brewfiles
INSERT INTO brewfiles (id, name, slug, description, author, category, packages, featured, downloads, likes, created_at, updated_at) VALUES
('clb1a2b3c4d5e6f7g8h9i0j1', 'Web Developer Essentials', 'web-developer-essentials', 'Essential tools for modern web development', 'johndoe', 'Development', ARRAY['node', 'npm', 'yarn', 'git', 'visual-studio-code', 'google-chrome', 'firefox', 'postman', 'docker'], true, 1250, 89, NOW(), NOW()),
('clb2b3c4d5e6f7g8h9i0j1k2', 'Data Science Toolkit', 'data-science-toolkit', 'Complete setup for data science and machine learning', 'datascientist', 'Data Science', ARRAY['python', 'jupyter', 'anaconda', 'r', 'rstudio', 'mysql', 'postgresql', 'mongodb'], true, 890, 67, NOW(), NOW()),
('clb3c4d5e6f7g8h9i0j1k2l3', 'Creative Designer Setup', 'creative-designer-setup', 'Tools for graphic design and creative work', 'designer123', 'Design', ARRAY['figma', 'sketch', 'blender', 'gimp', 'inkscape', 'fontforge'], false, 567, 34, NOW(), NOW()),
('clb4d5e6f7g8h9i0j1k2l3m4', 'DevOps Engineer Toolkit', 'devops-engineer-toolkit', 'Infrastructure and deployment tools', 'devopspro', 'DevOps', ARRAY['docker', 'kubernetes-cli', 'terraform', 'ansible', 'aws-cli', 'gcloud', 'helm'], true, 1100, 78, NOW(), NOW()),
('clb5e6f7g8h9i0j1k2l3m4n5', 'Mobile Development Setup', 'mobile-development-setup', 'Tools for iOS and Android development', 'mobiledev', 'Mobile', ARRAY['xcode', 'android-studio', 'flutter', 'react-native-cli', 'cocoapods'], false, 723, 45, NOW(), NOW());

-- Insert sample categories
INSERT INTO categories (id, name, slug, description, type, color, created_at, updated_at) VALUES
('clc1a2b3c4d5e6f7g8h9i0j1', 'Development', 'development', 'Software development tools and workflows', 'workflow', '#3B82F6', NOW(), NOW()),
('clc2b3c4d5e6f7g8h9i0j1k2', 'DevOps', 'devops', 'Infrastructure and deployment workflows', 'workflow', '#10B981', NOW(), NOW()),
('clc3c4d5e6f7g8h9i0j1k2l3', 'System', 'system', 'System administration and maintenance', 'workflow', '#F59E0B', NOW(), NOW()),
('clc4d5e6f7g8h9i0j1k2l3m4', 'Data Science', 'data-science', 'Data analysis and machine learning tools', 'brewfile', '#8B5CF6', NOW(), NOW()),
('clc5e6f7g8h9i0j1k2l3m4n5', 'Design', 'design', 'Creative and design tools', 'brewfile', '#EF4444', NOW(), NOW()),
('clc6f7g8h9i0j1k2l3m4n5o6', 'Mobile', 'mobile', 'Mobile development tools', 'brewfile', '#06B6D4', NOW(), NOW());
