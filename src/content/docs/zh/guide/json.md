---
title: "JSON"
sidebar:
  order: 4
---

使用 `std.json` 校验输入、解析数据并读取字符串属性。示例输出 `VJ`。

```vj
import io from "std.io"
import json from "std.json"

func main() -> int {
    let document = "{\"name\":\"VJ\"}"
    if json.isValid(document) {
        io.print(json.objectGetString(json.parseValue(document), "name"))
    }
    return 0
}
```


## 构造有类型的 JSON

开发预览：本节面向 VJ v1.2.0-rc.2 的语法简化开发版本。

在 `JsonValue` 参数、返回值、变量和字段的上下文中，可以直接使用对象和数组字面量。
嵌套值继承 JSON 上下文；同名属性可以简写，已有类型的数组可以整体转换。

```vj
import { JsonValue } from "std.jsonValue"
import json from "std.json"

func response(name: string, scores: [int]) -> JsonValue {
    return {name, scores, active: true, note: null}
}

func main() -> int {
    let value = response("VJ", [1, 2])
    assert(json.stringifyValue(value) == "{\"name\":\"VJ\",\"scores\":[1,2],\"active\":true,\"note\":null}", "typed JSON")
    return 0
}
```

没有 JSON 或声明的记录类型上下文时，`{name: "VJ"}` 是动态对象。
声明的记录类型会检查字段并应用其默认值。
`{...base, name}` 按顺序浅合并：后面的属性覆盖前面的值，嵌套动态对象仍然共享。
需要独立的深拷贝时，使用 JSON 克隆 API。

原有 `JsonValue::Object`、`JsonField` 和显式标量变体继续受支持。
当重复键本身属于载荷契约时，保留字段列表；普通唯一键构造优先使用字面量。

`json.objectFind(value, key)` 通过一次查找返回 `Option<JsonValue>`；
`json.findPath(value, ["settings", "name"])` 将每一段视为完整的键名。
`json.withDefaults(value, defaults)` 只补充缺失字段，保留已有的 null、false、0 和空字符串。
默认值采用浅合并。

## 解码为配置类型

预览：VJ v1.2.0-rc.2 语法简化开发版本。

`json.decode<T>` 返回 `Result<T, string>`。缺少必填字段或值类型不兼容时，
返回带有字段或数组下标路径的错误。缺少可空字段时得到 null。可选的浅层默认值
只填补缺失的键；未知键会被忽略。应用需要严格键名或业务校验时，应先校验再解码。
`try` 表达式可在错误类型相同的 Result 函数中向上传递错误。

```vj
import { Result } from "std.result"
import json from "std.json"

struct Settings { name: string; retries: int; note: string?; }

func readSettings(text: string) -> Result<Settings, string> {
    let defaults = json.parseValue("{\"retries\":3}");
    let settings = try json.decode<Settings>(json.parseValue(text), defaults);
    return Result::Ok(settings);
}

func main() -> int {
    let result = readSettings("{\"name\":\"VJ\"}");
    match result {
        Result::Ok(settings) => {
            assert(settings.name == "VJ" && settings.retries == 3 && settings.note == null,
                "decode uses missing-field defaults and optional absence");
        },
        Result::Err(error) => { throw error; }
    }
    return 0;
}
```
