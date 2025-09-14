#!/usr/bin/env node
'use strict';

var inquirer = require('inquirer');
var chalk = require('chalk');

var response = chalk.bold.cyan;
var title = chalk.bold.yellow;
var header = chalk.bold.green;

var resume = require('./resume.json');

var resumePrompts = {
  type: 'list',
  name: 'resumeOptions',
  message: 'What do you want to know about me?',
  choices: [...Object.keys(resume), 'Exit'],
};

function main() {
  console.clear();
  console.log(' ');
  console.log(' ');
  resumeHandler();
}

function resumeHandler() {
  console.log(
    "Hello, World! I'm Syed Ammar Hashmi, and welcome to my resume (npm style)!"
  );
  inquirer.prompt(resumePrompts).then((answer) => {
    if (answer.resumeOptions == 'Exit') {
      console.clear();
      console.log(title('Thank you for checking out my resume! 🙏'));
      return;
    }
    var option = answer.resumeOptions;
    console.log(header('--------------------------------------'));
    
    if (option === 'Experience' || option === 'Education' || option === 'Projects') {
      // Handle complex objects
      resume[option].forEach((item, index) => {
        console.log('\n' + title(`${index + 1}. ${item.Company || item.Institution || item.Name}`));
        if (item.Location) console.log(response(`   Location: ${item.Location}`));
        if (item.Role) console.log(response(`   Role: ${item.Role}`));
        if (item.Degree) console.log(response(`   Degree: ${item.Degree}`));
        if (item.Duration) console.log(response(`   Duration: ${item.Duration}`));
        if (item.Details) {
          console.log(response('   Details:'));
          item.Details.forEach(detail => {
            console.log(response(`     • ${detail}`));
          });
        }
        if (item.Description) {
          console.log(response('   Description:'));
          item.Description.forEach(desc => {
            console.log(response(`     • ${desc}`));
          });
        }
      });
    } else {
      // Handle simple arrays
      resume[option].forEach((info) => {
        console.log('\n' + response('• ' + info));
      });
    }
    
    console.log('\n' + header('--------------------------------------'));
    
    inquirer
      .prompt({
        type: 'list',
        name: 'exitBack',
        message: 'Go back or Exit?',
        choices: ['Back', 'Exit'],
      })
      .then((choice) => {
        if (choice.exitBack == 'Back') {
          console.clear();
          resumeHandler();
        } else {
          console.clear();
          console.log(title('Thank you for checking out my resume! 🙏'));
          return;
        }
      });
  });
}

main();