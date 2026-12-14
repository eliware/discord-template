const chatInputName = /^[-_'\p{L}\p{N}\p{sc=Deva}\p{sc=Thai}]{1,32}$/u;

function isValidCommandName(name) {
  return typeof name === "string" && chatInputName.test(name) && name === name.toLowerCase();
}

export default isValidCommandName;
