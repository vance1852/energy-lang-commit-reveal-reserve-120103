# 备用计划语言的先承诺后揭示语义

fixtures/program.txt 保存示例源稿。fixtures/records.json 保存与之对应的合成目标能力和交换记录。

## 交换约定

times 为逻辑拍，reserve 取整数。worlds 中的风与来水同时归属于同一世界，band 是端唯一可见的分类。在 t0 扣首段实际用量；t1 加本拍允许来水再扣第二段实际用量。t2 要交总备用，来风先支付，剩余由此储量承担，交完仍守 endFloor。extra 用同一储量并单独扣除。liveId 的受理固定从 t0 到已生效拍的动作。

## 读取资料

fixtures/wire.json 含两次 TCP 连接的分片，十六进制内容拼接后为 UTF-8 的换行分隔 JSON。测试只用回环地址重新传送字节。channel 标明记录种类，session 是来源局部键，record 为原记录。分片边界没有消息含义。

使用 Node.js 24.22.2 和标准库。运行 node --test 核对输入及回环通信，运行 node input.mjs 查看输入摘要。读取入口也接受同结构资料目录。manifest.json 保存源稿和记录原件的 SHA-256。
