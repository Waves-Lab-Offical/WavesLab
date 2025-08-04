import https from "https";

const isDebug = process.argv[2] == '--debug'

function getPublicIP(): Promise<string> {
    return new Promise((resolve, reject) => {
        https
            .get("https://api.ipify.org?format=json", (res) => {
                let data = "";

                res.on("data", (chunk) => (data += chunk));
                res.on("end", () => {
                    try {
                        const json = JSON.parse(data);
                        resolve(json.ip);
                    } catch (err) {
                        reject(err);
                    }
                });
            })
            .on("error", reject);
    });
}

const asyncfn = async () => {
    if (isDebug) {
        const IPV4 = await getPublicIP();
        console.debug(`${IPV4} is your Public WAN IPv4 Address`)
    }
}

asyncfn()

export default getPublicIP