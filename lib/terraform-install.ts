import process from "node:process"
import Bun from "bun"

async function lineByLine(strings: TemplateStringsArray, ...expressions: Bun.ShellExpression[]) {
    for await (const line of Bun.$(strings, ...expressions).lines()) {
        console.info(line)
    }
}

async function installLinux() {
    await lineByLine`wget -O - https://apt.releases.hashicorp.com/gpg | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg`
    await lineByLine`echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com $(grep -oP '(?<=UBUNTU_CODENAME=).*' /etc/os-release || lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/hashicorp.list`
    await lineByLine`sudo apt update && sudo apt install terraform`

    console.info("Complete.")
}

async function installWindows() {
    await lineByLine`winget install --exact --id Hashicorp.Terraform --source winget --accept-source-agreements --accept-package-agreements --silent`

    console.info("Complete.")
}

if (process.platform === "linux") {
    await installLinux()
} else if (process.platform === "win32") {
    await installWindows()
} else {
    throw new Error(`Terraform installation is not supported on ${process.platform}.`)
}
