#!/bin/bash
export DISABLE_MKDOCS_2_WARNING=true
export NO_MKDOCS_2_WARNING=true
export DOCS_DIR='en'
export SITE_NAME='anoni.net Docs — Personal Privacy Handbook'
export SITE_URL='https://anoni.net/docs/en/'
export SITE_DESC='A personal privacy handbook with steps you can follow for your phone, accounts and browsing, written with the Sinophone Asia-Pacific in mind.'
export NAV_START='Start'
export NAV_GUIDES='Guides'
export NAV_BASICS='Concepts'
export NAV_SCENARIOS='Scenarios'
export NAV_UTILS='Browser tools'
export NAV_POST='Updates'
export CATE_NAME='Categories'
export LANGUAGE='en'
export VARIANT_LABEL_STANDARD='standard site'
export VARIANT_LABEL_ONION='Onion edition'
export VARIANT_LABEL_IPFS='IPFS mirror'
export OVERRIDES='overrides_en'

mkdocs build -v -s -f ./mkdocs_en.yml -d ./output/en
