#!/bin/bash
# AI-Relay Hub 一键发布/同步脚本

# 设定路径
SOURCE_DIR="/Users/mac/.gemini/antigravity/scratch/ai-relay-blog"
TARGET_DIR="/Users/mac/Documents/open/airport-blog"

echo "============================================="
echo "   AI-Relay Hub 极客翡翠绿版 - 自动部署助手"
echo "============================================="
echo ""
echo "检测到您的旧博客目录为: $TARGET_DIR"
echo "当前全新设计的源码目录为: $SOURCE_DIR"
echo ""
echo "由于安全沙箱隔离限制，AI 助手无法在外部目录直接为您提交 Git。"
echo "此脚本将帮您一键同步文件到您的 Git 仓库，并自动执行提交！"
echo ""
echo "请选择您的发布方案："
echo "---------------------------------------------"
echo " [1] 覆写并升级：将新版 AI 中转评测网覆盖到旧博客目录，并自动推送到 Git"
echo " [2] 独立新仓库：在当前目录初始化新 Git 仓库，并关联到您指定的新 Github 地址"
echo " [3] 仅同步文件：仅将最新文件复制到旧博客目录，不执行 Git 提交"
echo " [q] 退出"
echo "---------------------------------------------"
read -p "请输入选项 [1/2/3/q]: " OPTION

case $OPTION in
  1)
    echo ""
    echo ">> 正在备份旧博客关键文件 (robots.txt & logo.png)..."
    mkdir -p "$TARGET_DIR/backup_old"
    [ -f "$TARGET_DIR/robots.txt" ] && cp "$TARGET_DIR/robots.txt" "$TARGET_DIR/backup_old/"
    [ -f "$TARGET_DIR/logo.png" ] && cp "$TARGET_DIR/logo.png" "$TARGET_DIR/backup_old/"
    
    echo ">> 正在同步最新 AI 中转站评测站源码到您的 Git 本地仓库..."
    # 清空旧目录，但保留 .git 文件夹和备份文件夹
    find "$TARGET_DIR" -maxdepth 1 ! -name ".git" ! -name "backup_old" ! -name "$basename $TARGET_DIR" -exec rm -rf {} + 2>/dev/null
    
    # 拷贝新源码
    cp -R "$SOURCE_DIR/"* "$TARGET_DIR/"
    rm -f "$TARGET_DIR/deploy.sh" # 避免把部署脚本也发布出去
    
    echo ">> 正在执行 Git 提交与同步推送..."
    cd "$TARGET_DIR"
    git add .
    git commit -m "feat: upgrade to new Cyber Emerald AI-Relay Hub with dynamic calculator & airport ads"
    
    echo ""
    echo ">> 正在尝试推送到云端仓库..."
    git push origin main || git push origin master
    
    echo ""
    echo "🎉 部署完成！您的 Cloudflare Pages 将在数十秒内自动完成构建并上线！"
    ;;
    
  2)
    echo ""
    read -p "请输入您要关联的 Github/Gitlab 新仓库 SSH/HTTPS 地址: " REPO_URL
    if [ -z "$REPO_URL" ]; then
      echo "❌ 仓库地址不能为空，退出脚本。"
      exit 1
    fi
    
    echo ">> 正在本地初始化新 Git 仓库..."
    cd "$SOURCE_DIR"
    rm -rf .git
    git init
    git add .
    git commit -m "feat: initialize brand new Cyber Emerald AI-Relay Hub"
    git branch -M main
    git remote add origin "$REPO_URL"
    
    echo ">> 正在推送代码到新仓库..."
    git push -u origin main
    
    echo ""
    echo "🎉 新仓库推送完成！请在 Cloudflare Pages 中关联此新仓库即可全球上线！"
    ;;
    
  3)
    echo ""
    echo ">> 正在将源码同步至: $TARGET_DIR ..."
    cp -R "$SOURCE_DIR/"* "$TARGET_DIR/"
    rm -f "$TARGET_DIR/deploy.sh"
    echo "🎉 同步成功！您可自行前往 $TARGET_DIR 进行后续操作。"
    ;;
    
  q|*)
    echo "已退出部署助手。"
    exit 0
    ;;
esac
