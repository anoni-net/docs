#!/bin/bash
export DISABLE_MKDOCS_2_WARNING=true
export NO_MKDOCS_2_WARNING=true
export DOCS_DIR='zh-CN'
export SITE_NAME='匿名网络社区 anoni.net/Docs'
export SITE_URL='https://anoni.net/docs/zh-cn/'
export SITE_DESC='个人隐私手册，从手机、账号到上网记录，整理成可以照着做的步骤，整站可以离线阅读。'
export NAV_START='开始'
export NAV_INTRO='认识匿名网络'
export NAV_UTILS='浏览器工具'
export NAV_PP='参与项目'
export NAV_PPP='参与准备'
export NAV_POST='信息更新'
export NAV_WATCHER='监控观察'
export CATE_NAME='文章类型'
export LANGUAGE='zh'
export VARIANT_LABEL_STANDARD='标准网站'
export VARIANT_LABEL_ONION='Onion 版本'
export VARIANT_LABEL_IPFS='IPFS 镜像'
export OVERRIDES='overrides_cn'

mkdocs build -v -s -f ./mkdocs_cn.yml -d ./output/zh-cn
