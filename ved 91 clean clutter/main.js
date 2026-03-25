import fs from "fs/promises"
import fsn from "fs"
import path from "path"


const basepath = "C:\\Users\\khush\\OneDrive\\Documents\\sigma webdev practice\\ved 91 clean clutter"

let files = await fs.readdir(basepath)

for (const item of files) {
    console.log("running for ", item)
    let ext = item.split(".")[item.split(".").length - 1]
    if (ext != "js" && ext != "json" && item.split(".").length > 1) {
        if (fsn.existsSync(ext)) {
            fs.rename(path.join(basepath, item), path.join(basepath, ext, item))

        } else {
            fs.mkdir(ext)
            fs.rename(path.join(basepath, item), path.join(basepath, ext, item))
        }

    }


}