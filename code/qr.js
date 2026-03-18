
const inquirer = require('inquirer');
const qr = require('qr-image');
const fs = require('fs');

inquirer
    .prompt([
        {
            type: 'input',
            message: "Type in your URL: ",
            name: "URL"
        }
    ])
    .then((answers) => {
        const url = answers.URL;

        var qr_svg = qr.image(url);
        qr_svg.pipe(fs.createWriteStream("qr_img.svg"));

        fs.writeFile("URL.txt", url, (err) => {
            if (err) throw err;
            console.log("QR Code has been generated as qr_img.svg and URL saved in URL.txt!");
        });
    })
    .catch((error) => {
        console.log("An error occurred:", error);
    });