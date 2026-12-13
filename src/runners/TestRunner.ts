import { exec } from "child_process";

exec(
"npx cucumber-js",
(error, stdout, stderr) => {

if(error){

console.log(error);

return;
}

console.log(stdout);

});