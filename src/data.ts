import type { Scenario } from './types';
export const scenarios: Scenario[] = [
 { id:'exam', title:'EXAM TOMORROW', subtitle:'A quiet night before a hard deadline.', task:'Review 3 exam chapters', target:3, time:105, signals:[
 {id:'s1',sender:'MOM',message:'Call me when you get a minute ❤️',detail:'No emergency mentioned. She knows you are studying tonight.',action:'BATCH',urgent:false,why:'A caring check-in can wait until your planned break.'},
 {id:'s2',sender:'CAMPUS SECURITY',message:'New sign-in from an unknown device. Was this you?',detail:'Your account may be at risk. The link expires in 10 minutes.',action:'NOW',urgent:true,why:'A possible account breach needs immediate attention.'},
 {id:'s3',sender:'MEMES 4EVER',message:'😭😭 look at this',detail:'The group has sent 38 messages in the last hour.',action:'MUTE',urgent:false,why:'High volume, no request, no deadline: silence the noise.'},
 {id:'s4',sender:'STUDY GROUP',message:'What was the formula on page 42?',detail:'The class notes are pinned in the shared folder.',action:'BATCH',urgent:false,why:'Useful, but the answer is already available and can wait.'},
 {id:'s5',sender:'DELIVERY',message:'Your package arrives tomorrow, 10am–1pm.',detail:'No action is needed now.',action:'MUTE',urgent:false,why:'An update with no required action does not need attention.'}]},
 { id:'project',title:'GROUP PROJECT CHAOS',subtitle:'Keep the team moving without living in chat.',task:'Prepare the final presentation',target:4,time:120,signals:[
 {id:'p1',sender:'TEAM LEAD',message:'The client moved the review to 6:30. Can you confirm?',detail:'The whole team needs the new time before they can rehearse.',action:'NOW',urgent:true,why:'A time-sensitive change blocks the team.'},
 {id:'p2',sender:'DESIGN TEAM',message:'Three logo options are ready for review.',detail:'Feedback is due tomorrow morning; all options are in the deck.',action:'BATCH',urgent:false,why:'Important project work, but not an immediate interruption.'},
 {id:'p3',sender:'OFF TOPIC',message:'anyone watching the match',detail:'The channel is unrelated to the project.',action:'MUTE',urgent:false,why:'No project impact or response required.'},
 {id:'p4',sender:'TEAMMATE · MAYA',message:'I cannot access the final slides. Rehearsal starts now.',detail:'Maya is presenting first and has no local copy.',action:'NOW',urgent:true,why:'A teammate is blocked right before rehearsal.'},
 {id:'p5',sender:'TEAM LEAD',message:'Please add the sources slide.',detail:'The brief says it is required. Submission is tomorrow.',action:'BATCH',urgent:false,why:'Necessary work, but it belongs in your planned review.'}]},
 { id:'storm',title:'DEADLINE STORM',subtitle:'A dozen pings. Only a few really matter.',task:'Submit the finished assignment',target:5,time:140,signals:[
 {id:'d1',sender:'COURSE PORTAL',message:'Submission closes in 20 minutes.',detail:'Your file is not uploaded. The portal is working now.',action:'NOW',urgent:true,why:'The hard deadline is close and the task is incomplete.'},
 {id:'d2',sender:'FRIEND',message:'Coffee tomorrow? ☕',detail:'A friendly invitation with no time pressure.',action:'BATCH',urgent:false,why:'Reply later when you have a natural break.'},
 {id:'d3',sender:'SHOP DEALS',message:'Flash sale ends in 8 minutes!',detail:'You did not ask for shopping updates.',action:'MUTE',urgent:false,why:'Manufactured urgency is still low priority.'},
 {id:'d4',sender:'INSTRUCTOR',message:'I extended your upload window by 15 minutes.',detail:'This applies to your section. Confirmation is in the course portal.',action:'NOW',urgent:true,why:'A verified deadline change affects your immediate plan.'},
 {id:'d5',sender:'GROUP CHAT',message:'who has the lecture notes?',detail:'The notes are already attached to the class page.',action:'MUTE',urgent:false,why:'No need to stop work for a question with an existing answer.'},
 {id:'d6',sender:'CALENDAR',message:'Tomorrow: project check-in, 2:00pm.',detail:'The event is already on your calendar.',action:'BATCH',urgent:false,why:'A reminder for tomorrow can wait.'}]}
];
