# ro-visual-simulator

# Technologies
- Vue.js
- Bootstrap 5
- HTML

# Screenshots
![image](https://user-images.githubusercontent.com/10372732/172491698-7e3f92d6-a89c-4f69-b541-54487ab1a802.png)



## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).

### Extract Ragnarok Online GRF files
Ref: https://github.com/zhad3/zextractor
Config: `docs/extractor/zextractor.conf`
```
# Run zextractor with config file in same directory
./zextractor
```

### Compile item lua with luad decompiler
File: `docs/luadecompiler/luad.bat`

Must have unluac.jar in same directory

Get file `<Ragnarok dir>\System\itemInfo_new.lub` from RO folder
```
luad.bat -i itemInfo_new.lub
```
Result file will be `itemInfo_new.lub_dec_<date>.lua`

Compare with previous revision.

### Update Data from Divide-Pride command

Save item id in **[xxxxx]** to file `ggt_costume_ids.json`

Run following command with input file above to get information of costume item from divine-pride API

```
#Run in WSL Ubuntu terminal
for i in $(< 20240602_Costume.json); do
    itemUrl="https://www.divine-pride.net/api/database/Item/$i?server=thROG&apiKey=2099a2704d2291dfa89392089e874d78"
    echo "Fething for $i with $itemUrl"
    item=$(curl -s "$itemUrl")
    echo "{\"id\": $i, \"name\": \"$(echo $item | jq -r '.name')\", \"viewId\": $(echo $item | jq -r '.classNum'), \"location\": \"$(echo $item | jq -r '.location')\"},"  >> 20240602_Costume_update.txt   
done
```

Use record in `ggt_costume_ids_update.json` to update in `src/static/data/costume/*.json`

### Zip and deploy data to server
```shell
# Rovis server extract command
# Zip data from zextractor above as roggt_data_YYYYMMDD.zip

# 1 clear current
cd /usr/app/rovisual/rodata/data

sudo rm -rf palette/ luafiles514/ imf/ sprite/

# 2 extract new
sudo unzip -o roggt_data_YYYYMMDD.zip |& tee -a ../extract_roggt_data_YYYYMMDD.log
```
