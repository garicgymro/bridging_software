/*********************************** 
 * Welcome To The Experiment! *
 ***********************************/


// store info about the experiment session:
let expName = 'Welcome to the experiment!';  // from the Builder filename that created this script
let expInfo = {
    'participant': '',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color('white'),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(prewelcomeRoutineBegin());
flowScheduler.add(prewelcomeRoutineEachFrame());
flowScheduler.add(prewelcomeRoutineEnd());
flowScheduler.add(PIS_surveyRoutineBegin());
flowScheduler.add(PIS_surveyRoutineEachFrame());
flowScheduler.add(PIS_surveyRoutineEnd());
flowScheduler.add(welcome_and_instructionsRoutineBegin());
flowScheduler.add(welcome_and_instructionsRoutineEachFrame());
flowScheduler.add(welcome_and_instructionsRoutineEnd());
flowScheduler.add(instructions2RoutineBegin());
flowScheduler.add(instructions2RoutineEachFrame());
flowScheduler.add(instructions2RoutineEnd());
flowScheduler.add(select_orderRoutineBegin());
flowScheduler.add(select_orderRoutineEachFrame());
flowScheduler.add(select_orderRoutineEnd());
flowScheduler.add(instructions_vocabRoutineBegin());
flowScheduler.add(instructions_vocabRoutineEachFrame());
flowScheduler.add(instructions_vocabRoutineEnd());
const vocabTeachingLoopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(vocabTeachingLoopLoopBegin(vocabTeachingLoopLoopScheduler));
flowScheduler.add(vocabTeachingLoopLoopScheduler);
flowScheduler.add(vocabTeachingLoopLoopEnd);


const vocabQuizLoopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(vocabQuizLoopLoopBegin(vocabQuizLoopLoopScheduler));
flowScheduler.add(vocabQuizLoopLoopScheduler);
flowScheduler.add(vocabQuizLoopLoopEnd);


flowScheduler.add(instructions_exposureRoutineBegin());
flowScheduler.add(instructions_exposureRoutineEachFrame());
flowScheduler.add(instructions_exposureRoutineEnd());
const Phase1_exp_pt1LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(Phase1_exp_pt1LoopBegin(Phase1_exp_pt1LoopScheduler));
flowScheduler.add(Phase1_exp_pt1LoopScheduler);
flowScheduler.add(Phase1_exp_pt1LoopEnd);






const Phase2_exp_pt2LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(Phase2_exp_pt2LoopBegin(Phase2_exp_pt2LoopScheduler));
flowScheduler.add(Phase2_exp_pt2LoopScheduler);
flowScheduler.add(Phase2_exp_pt2LoopEnd);






flowScheduler.add(test_instructionsRoutineBegin());
flowScheduler.add(test_instructionsRoutineEachFrame());
flowScheduler.add(test_instructionsRoutineEnd());
const Phase3_testLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(Phase3_testLoopBegin(Phase3_testLoopScheduler));
flowScheduler.add(Phase3_testLoopScheduler);
flowScheduler.add(Phase3_testLoopEnd);




flowScheduler.add(socialQsRoutineBegin());
flowScheduler.add(socialQsRoutineEachFrame());
flowScheduler.add(socialQsRoutineEnd());
flowScheduler.add(debriefRoutineBegin());
flowScheduler.add(debriefRoutineEachFrame());
flowScheduler.add(debriefRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // libraries:
    {'surveyLibrary': true},
    // resources:
    {'name': 'VocabTeach_conditions.xlsx', 'path': 'VocabTeach_conditions.xlsx'},
    {'name': 'VocabTeach_conditions.xlsx', 'path': 'VocabTeach_conditions.xlsx'},
    {'name': 'survey_0f1c2478-3c09-413b-b94e-1be1b2b5bbe2.json', 'path': 'survey_0f1c2478-3c09-413b-b94e-1be1b2b5bbe2.json'},
    {'name': 'default.png', 'path': 'https://pavlovia.org/assets/default/default.png'},
    {'name': 'survey_f7291667-0c2a-430c-905c-2b66c8edc1df.json', 'path': 'survey_f7291667-0c2a-430c-905c-2b66c8edc1df.json'},
    {'name': 'survey_b5ab1e52-46c4-40a0-ac3e-c74d34b65587.json', 'path': 'survey_b5ab1e52-46c4-40a0-ac3e-c74d34b65587.json'},
    {'name': 'stim_001_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_001_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_002_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_002_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_003_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_003_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_004_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_004_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_005_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_005_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_006_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_006_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_007_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_007_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_008_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_008_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_009_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_009_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_010_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_010_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_011_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_011_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_012_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_012_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_013_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_013_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_014_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_014_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_015_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_015_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_016_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_016_house_yes_houseside_left_travel_left_entering_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_017_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_017_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_018_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_018_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_019_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_019_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_020_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_020_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_021_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_021_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_022_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_022_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_023_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_023_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_024_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_024_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_025_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_025_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_026_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_026_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_027_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_027_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_028_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_028_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_029_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_029_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_030_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_030_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_031_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_031_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_032_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_032_house_yes_houseside_left_travel_left_entering_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_033_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_033_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_034_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_034_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_035_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_035_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_036_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_036_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_037_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_037_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_038_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_038_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_039_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_039_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_040_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_040_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_041_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_041_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_042_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_042_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_043_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_043_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_044_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_044_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_045_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_045_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_046_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_046_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_047_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_047_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_048_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_048_house_yes_houseside_left_travel_left_entering_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_049_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_049_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_050_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_050_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_051_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_051_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_052_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_052_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_053_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_053_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_054_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_054_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_055_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_055_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_056_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_056_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_057_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_057_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_058_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_058_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_059_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_059_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_060_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_060_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_061_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_061_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_062_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_062_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_063_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_063_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_064_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_064_house_yes_houseside_left_travel_left_entering_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_065_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_065_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_066_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_066_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_067_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_067_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_068_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_068_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_069_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_069_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_070_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_070_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_071_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_071_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_072_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_072_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_073_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_073_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_074_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_074_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_075_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_075_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_076_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_076_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_077_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_077_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_078_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_078_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_079_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_079_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_080_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_080_house_yes_houseside_left_travel_left_entering_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_081_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_081_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_082_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_082_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_083_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_083_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_084_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_084_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_085_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_085_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_086_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_086_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_087_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_087_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_088_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_088_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_089_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_089_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_090_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_090_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_091_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_091_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_092_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_092_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_093_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_093_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_094_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_094_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_095_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_095_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_096_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_096_house_yes_houseside_left_travel_left_entering_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_097_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_097_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_098_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_098_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_099_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_099_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_100_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_100_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_101_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_101_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_102_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_102_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_103_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_103_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_104_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_104_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_105_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_105_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_106_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_106_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_107_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_107_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_108_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_108_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_109_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_109_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_110_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_110_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_111_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_111_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_112_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_112_house_yes_houseside_left_travel_left_entering_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_113_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_113_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_114_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_114_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_115_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_115_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_116_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_116_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_117_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_117_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_118_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_118_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_119_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_119_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_120_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_120_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_121_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_121_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_122_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_122_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_123_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_123_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_124_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_124_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_125_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_125_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_126_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_126_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_127_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_127_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_128_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_128_house_yes_houseside_left_travel_left_entering_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_129_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_129_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_130_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_130_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_131_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_131_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_132_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_132_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_133_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_133_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_134_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_134_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_135_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_135_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_136_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_136_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_137_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_137_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_138_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_138_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_139_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_139_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_140_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_140_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_141_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_141_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_142_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_142_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_143_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_143_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_144_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_144_house_yes_houseside_left_travel_right_exiting_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_145_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_145_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_146_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_146_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_147_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_147_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_148_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_148_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_149_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_149_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_150_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_150_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_151_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_151_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_152_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_152_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_153_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_153_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_154_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_154_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_155_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_155_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_156_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_156_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_157_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_157_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_158_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_158_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_159_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_159_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_160_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_160_house_yes_houseside_left_travel_right_exiting_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_161_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_161_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_162_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_162_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_163_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_163_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_164_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_164_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_165_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_165_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_166_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_166_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_167_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_167_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_168_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_168_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_169_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_169_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_170_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_170_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_171_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_171_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_172_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_172_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_173_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_173_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_174_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_174_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_175_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_175_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_176_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_176_house_yes_houseside_left_travel_right_exiting_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_177_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_177_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_178_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_178_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_179_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_179_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_180_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_180_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_181_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_181_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_182_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_182_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_183_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_183_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_184_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_184_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_185_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_185_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_186_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_186_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_187_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_187_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_188_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_188_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_189_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_189_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_190_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_190_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_191_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_191_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_192_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_192_house_yes_houseside_left_travel_right_exiting_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_193_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_193_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_194_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_194_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_195_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_195_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_196_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_196_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_197_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_197_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_198_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_198_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_199_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_199_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_200_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_200_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_201_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_201_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_202_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_202_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_203_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_203_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_204_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_204_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_205_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_205_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_206_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_206_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_207_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_207_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_208_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_208_house_yes_houseside_left_travel_right_exiting_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_209_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_209_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_210_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_210_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_211_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_211_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_212_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_212_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_213_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_213_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_214_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_214_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_215_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_215_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_216_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_216_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_217_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_217_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_218_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_218_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_219_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_219_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_220_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_220_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_221_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_221_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_222_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_222_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_223_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_223_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_224_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_224_house_yes_houseside_left_travel_right_exiting_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_225_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_225_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_226_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_226_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_227_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_227_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_228_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_228_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_229_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_229_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_230_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_230_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_231_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_231_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_232_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_232_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_233_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_233_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_234_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_234_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_235_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_235_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_236_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_236_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_237_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_237_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_238_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_238_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_239_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_239_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_240_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_240_house_yes_houseside_left_travel_right_exiting_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_241_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_241_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_242_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_242_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_243_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_243_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_244_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_244_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_245_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_245_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_246_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_246_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_247_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_247_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_248_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_248_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_249_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_249_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_250_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_250_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_251_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_251_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_252_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_252_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_253_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_253_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_254_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_254_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_255_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_255_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_256_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_256_house_yes_houseside_left_travel_right_exiting_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_257_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_257_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_258_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_258_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_259_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_259_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_260_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_260_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_261_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_261_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_262_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_262_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_263_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_263_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_264_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_264_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_265_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_265_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_266_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_266_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_267_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_267_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_268_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_268_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_269_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_269_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_270_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_270_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_271_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_271_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_272_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_272_house_yes_houseside_right_travel_left_exiting_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_273_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_273_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_274_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_274_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_275_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_275_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_276_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_276_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_277_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_277_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_278_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_278_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_279_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_279_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_280_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_280_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_281_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_281_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_282_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_282_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_283_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_283_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_284_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_284_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_285_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_285_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_286_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_286_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_287_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_287_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_288_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_288_house_yes_houseside_right_travel_left_exiting_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_289_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_289_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_290_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_290_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_291_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_291_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_292_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_292_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_293_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_293_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_294_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_294_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_295_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_295_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_296_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_296_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_297_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_297_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_298_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_298_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_299_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_299_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_300_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_300_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_301_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_301_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_302_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_302_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_303_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_303_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_304_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_304_house_yes_houseside_right_travel_left_exiting_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_305_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_305_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_306_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_306_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_307_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_307_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_308_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_308_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_309_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_309_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_310_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_310_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_311_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_311_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_312_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_312_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_313_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_313_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_314_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_314_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_315_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_315_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_316_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_316_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_317_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_317_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_318_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_318_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_319_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_319_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_320_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_320_house_yes_houseside_right_travel_left_exiting_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_321_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_321_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_322_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_322_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_323_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_323_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_324_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_324_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_325_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_325_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_326_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_326_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_327_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_327_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_328_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_328_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_329_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_329_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_330_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_330_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_331_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_331_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_332_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_332_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_333_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_333_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_334_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_334_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_335_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_335_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_336_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_336_house_yes_houseside_right_travel_left_exiting_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_337_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_337_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_338_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_338_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_339_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_339_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_340_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_340_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_341_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_341_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_342_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_342_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_343_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_343_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_344_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_344_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_345_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_345_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_346_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_346_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_347_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_347_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_348_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_348_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_349_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_349_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_350_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_350_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_351_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_351_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_352_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_352_house_yes_houseside_right_travel_left_exiting_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_353_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_353_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_354_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_354_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_355_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_355_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_356_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_356_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_357_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_357_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_358_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_358_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_359_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_359_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_360_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_360_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_361_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_361_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_362_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_362_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_363_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_363_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_364_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_364_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_365_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_365_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_366_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_366_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_367_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_367_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_368_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_368_house_yes_houseside_right_travel_left_exiting_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_369_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_369_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_370_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_370_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_371_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_371_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_372_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_372_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_373_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_373_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_374_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_374_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_375_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_375_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_376_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_376_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_377_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_377_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_378_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_378_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_379_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_379_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_380_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_380_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_381_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_381_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_382_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_382_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_383_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_383_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_384_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_384_house_yes_houseside_right_travel_left_exiting_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_385_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_385_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_386_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_386_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_387_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_387_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_388_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_388_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_389_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_389_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_390_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_390_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_391_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_391_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_392_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_392_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_393_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_393_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_394_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_394_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_395_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_395_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_396_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_396_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_397_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_397_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_398_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_398_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_399_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_399_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_400_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_400_house_yes_houseside_right_travel_right_entering_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_401_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_401_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_402_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_402_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_403_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_403_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_404_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_404_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_405_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_405_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_406_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_406_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_407_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_407_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_408_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_408_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_409_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_409_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_410_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_410_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_411_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_411_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_412_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_412_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_413_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_413_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_414_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_414_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_415_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_415_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_416_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_416_house_yes_houseside_right_travel_right_entering_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_417_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_417_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_418_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_418_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_419_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_419_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_420_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_420_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_421_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_421_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_422_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_422_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_423_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_423_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_424_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_424_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_425_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_425_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_426_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_426_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_427_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_427_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_428_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_428_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_429_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_429_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_430_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_430_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_431_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_431_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_432_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_432_house_yes_houseside_right_travel_right_entering_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_433_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_433_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_434_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_434_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_435_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_435_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_436_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_436_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_437_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_437_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_438_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_438_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_439_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_439_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_440_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_440_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_441_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_441_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_442_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_442_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_443_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_443_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_444_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_444_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_445_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_445_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_446_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_446_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_447_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_447_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_448_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_448_house_yes_houseside_right_travel_right_entering_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_449_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_449_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_450_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_450_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_451_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_451_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_452_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_452_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_453_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_453_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_454_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_454_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_455_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_455_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_456_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_456_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_457_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_457_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_458_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_458_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_459_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_459_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_460_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_460_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_461_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_461_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_462_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_462_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_463_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_463_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_464_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_464_house_yes_houseside_right_travel_right_entering_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_465_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_465_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_466_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_466_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_467_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_467_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_468_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_468_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_469_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_469_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_470_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_470_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_471_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_471_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_472_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_472_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_473_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_473_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_474_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_474_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_475_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_475_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_476_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_476_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_477_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_477_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_478_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_478_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_479_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_479_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_480_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_480_house_yes_houseside_right_travel_right_entering_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_481_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_481_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_482_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_482_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_483_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_483_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_484_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_484_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_485_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_485_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_486_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_486_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_487_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_487_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_488_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_488_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_489_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_489_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_490_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_490_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_491_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_491_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_492_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_492_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_493_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_493_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_494_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_494_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_495_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_495_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_496_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_496_house_yes_houseside_right_travel_right_entering_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_497_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_497_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_498_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_498_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_499_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_499_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_500_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_500_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_501_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_501_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_502_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_502_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_503_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_503_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_504_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_504_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_505_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_505_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_506_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_506_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_507_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_507_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_508_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_508_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_509_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_509_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_510_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_510_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_511_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_511_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_512_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_512_house_yes_houseside_right_travel_right_entering_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_513_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_513_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_514_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_514_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_515_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_515_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_516_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_516_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_517_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_517_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_518_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_518_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_519_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_519_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_520_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_520_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_521_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_521_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_522_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_522_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_523_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_523_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_524_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_524_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_525_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_525_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_526_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_526_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_527_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_527_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_528_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_528_house_no_houseside_left_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_529_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_529_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_530_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_530_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_531_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_531_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_532_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_532_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_533_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_533_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_534_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_534_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_535_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_535_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_536_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_536_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_537_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_537_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_538_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_538_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_539_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_539_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_540_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_540_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_541_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_541_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_542_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_542_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_543_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_543_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_544_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_544_house_no_houseside_left_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_545_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_545_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_546_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_546_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_547_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_547_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_548_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_548_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_549_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_549_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_550_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_550_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_551_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_551_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_552_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_552_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_553_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_553_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_554_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_554_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_555_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_555_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_556_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_556_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_557_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_557_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_558_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_558_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_559_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_559_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_560_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_560_house_no_houseside_left_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_561_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_561_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_562_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_562_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_563_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_563_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_564_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_564_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_565_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_565_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_566_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_566_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_567_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_567_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_568_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_568_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_569_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_569_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_570_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_570_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_571_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_571_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_572_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_572_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_573_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_573_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_574_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_574_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_575_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_575_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_576_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_576_house_no_houseside_left_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_577_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_577_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_578_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_578_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_579_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_579_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_580_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_580_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_581_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_581_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_582_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_582_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_583_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_583_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_584_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_584_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_585_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_585_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_586_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_586_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_587_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_587_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_588_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_588_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_589_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_589_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_590_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_590_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_591_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_591_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_592_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_592_house_no_houseside_left_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_593_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_593_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_594_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_594_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_595_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_595_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_596_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_596_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_597_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_597_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_598_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_598_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_599_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_599_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_600_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_600_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_601_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_601_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_602_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_602_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_603_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_603_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_604_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_604_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_605_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_605_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_606_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_606_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_607_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_607_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_608_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_608_house_no_houseside_left_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_609_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_609_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_610_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_610_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_611_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_611_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_612_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_612_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_613_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_613_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_614_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_614_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_615_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_615_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_616_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_616_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_617_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_617_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_618_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_618_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_619_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_619_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_620_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_620_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_621_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_621_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_622_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_622_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_623_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_623_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_624_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_624_house_no_houseside_left_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_625_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_625_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_626_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_626_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_627_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_627_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_628_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_628_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_629_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_629_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_630_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_630_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_631_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_631_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_632_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_632_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_633_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_633_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_634_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_634_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_635_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_635_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_636_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_636_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_637_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_637_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_638_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_638_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_639_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_639_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_640_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_640_house_no_houseside_left_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_641_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_641_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_642_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_642_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_643_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_643_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_644_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_644_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_645_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_645_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_646_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_646_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_647_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_647_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_648_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_648_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_649_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_649_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_650_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_650_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_651_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_651_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_652_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_652_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_653_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_653_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_654_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_654_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_655_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_655_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_656_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_656_house_no_houseside_left_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_657_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_657_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_658_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_658_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_659_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_659_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_660_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_660_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_661_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_661_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_662_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_662_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_663_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_663_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_664_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_664_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_665_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_665_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_666_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_666_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_667_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_667_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_668_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_668_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_669_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_669_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_670_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_670_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_671_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_671_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_672_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_672_house_no_houseside_left_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_673_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_673_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_674_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_674_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_675_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_675_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_676_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_676_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_677_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_677_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_678_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_678_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_679_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_679_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_680_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_680_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_681_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_681_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_682_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_682_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_683_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_683_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_684_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_684_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_685_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_685_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_686_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_686_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_687_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_687_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_688_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_688_house_no_houseside_left_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_689_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_689_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_690_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_690_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_691_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_691_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_692_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_692_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_693_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_693_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_694_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_694_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_695_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_695_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_696_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_696_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_697_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_697_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_698_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_698_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_699_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_699_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_700_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_700_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_701_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_701_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_702_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_702_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_703_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_703_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_704_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_704_house_no_houseside_left_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_705_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_705_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_706_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_706_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_707_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_707_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_708_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_708_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_709_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_709_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_710_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_710_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_711_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_711_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_712_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_712_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_713_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_713_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_714_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_714_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_715_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_715_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_716_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_716_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_717_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_717_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_718_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_718_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_719_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_719_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_720_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_720_house_no_houseside_left_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_721_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_721_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_722_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_722_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_723_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_723_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_724_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_724_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_725_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_725_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_726_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_726_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_727_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_727_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_728_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_728_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_729_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_729_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_730_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_730_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_731_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_731_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_732_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_732_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_733_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_733_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_734_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_734_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_735_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_735_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_736_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_736_house_no_houseside_left_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_737_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_737_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_738_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_738_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_739_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_739_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_740_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_740_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_741_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_741_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_742_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_742_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_743_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_743_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_744_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_744_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_745_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_745_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_746_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_746_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_747_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_747_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_748_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_748_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_749_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_749_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_750_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_750_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_751_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_751_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_752_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_752_house_no_houseside_left_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_753_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_753_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_754_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_754_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_755_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_755_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_756_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_756_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_757_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_757_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_758_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_758_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_759_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_759_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_760_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_760_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_761_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_761_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_762_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_762_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_763_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_763_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_764_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_764_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_765_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_765_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_766_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_766_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_767_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_767_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_768_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_768_house_no_houseside_left_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_769_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_769_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_770_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_770_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_771_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_771_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_772_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_772_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_773_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_773_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_774_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_774_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_775_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_775_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_776_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_776_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_777_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_777_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_778_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_778_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_779_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_779_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_780_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_780_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_781_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_781_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_782_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_782_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_783_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_783_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_784_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_784_house_no_houseside_right_travel_left_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_785_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_785_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_786_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_786_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_787_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_787_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_788_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_788_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_789_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_789_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_790_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_790_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_791_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_791_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_792_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_792_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_793_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_793_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_794_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_794_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_795_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_795_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_796_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_796_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_797_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_797_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_798_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_798_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_799_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_799_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_800_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_800_house_no_houseside_right_travel_left_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_801_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_801_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_802_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_802_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_803_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_803_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_804_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_804_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_805_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_805_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_806_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_806_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_807_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_807_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_808_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_808_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_809_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_809_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_810_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_810_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_811_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_811_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_812_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_812_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_813_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_813_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_814_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_814_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_815_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_815_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_816_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_816_house_no_houseside_right_travel_left_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_817_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_817_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_818_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_818_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_819_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_819_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_820_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_820_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_821_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_821_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_822_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_822_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_823_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_823_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_824_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_824_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_825_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_825_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_826_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_826_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_827_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_827_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_828_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_828_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_829_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_829_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_830_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_830_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_831_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_831_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_832_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_832_house_no_houseside_right_travel_left_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_833_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_833_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_834_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_834_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_835_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_835_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_836_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_836_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_837_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_837_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_838_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_838_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_839_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_839_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_840_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_840_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_841_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_841_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_842_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_842_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_843_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_843_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_844_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_844_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_845_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_845_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_846_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_846_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_847_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_847_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_848_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_848_house_no_houseside_right_travel_left_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_849_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_849_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_850_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_850_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_851_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_851_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_852_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_852_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_853_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_853_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_854_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_854_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_855_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_855_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_856_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_856_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_857_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_857_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_858_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_858_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_859_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_859_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_860_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_860_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_861_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_861_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_862_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_862_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_863_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_863_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_864_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_864_house_no_houseside_right_travel_left_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_865_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_865_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_866_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_866_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_867_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_867_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_868_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_868_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_869_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_869_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_870_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_870_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_871_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_871_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_872_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_872_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_873_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_873_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_874_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_874_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_875_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_875_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_876_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_876_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_877_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_877_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_878_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_878_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_879_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_879_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_880_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_880_house_no_houseside_right_travel_left_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_881_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_881_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_882_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_882_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_883_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_883_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_884_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_884_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_885_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_885_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_886_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_886_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_887_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_887_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_888_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_888_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_889_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_889_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_890_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_890_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_891_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_891_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_892_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_892_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_893_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_893_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_894_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_894_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_895_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_895_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_896_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_896_house_no_houseside_right_travel_left_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_897_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_897_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_898_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_898_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_899_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_899_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_900_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_900_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_901_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_901_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_902_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_902_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_903_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_903_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_904_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_904_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_905_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_905_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_906_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_906_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_907_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_907_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_908_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_908_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_909_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_909_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_910_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_910_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_911_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_911_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_912_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_912_house_no_houseside_right_travel_right_notentering_smooth_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_913_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_913_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_914_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_914_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_915_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_915_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_916_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_916_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_917_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_917_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_918_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_918_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_919_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_919_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_920_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_920_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_921_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_921_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_922_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_922_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_923_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_923_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_924_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_924_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_925_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_925_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_926_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_926_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_927_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_927_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_928_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_928_house_no_houseside_right_travel_right_notentering_smooth_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_929_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_929_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_930_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_930_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_931_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_931_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_932_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_932_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_933_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_933_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_934_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_934_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_935_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_935_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_936_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_936_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_937_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_937_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_938_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_938_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_939_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_939_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_940_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_940_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_941_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_941_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_942_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_942_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_943_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_943_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_944_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_944_house_no_houseside_right_travel_right_notentering_smooth_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_945_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_945_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_946_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_946_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_947_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_947_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_948_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_948_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_949_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_949_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_950_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_950_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_951_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_951_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_952_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_952_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_953_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_953_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_954_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_954_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_955_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_955_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_956_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_956_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_957_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_957_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_958_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_958_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_959_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_959_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_960_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_960_house_no_houseside_right_travel_right_notentering_smooth_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_961_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_961_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_962_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_962_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_963_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_963_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_964_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_964_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_965_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_965_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_966_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_966_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_967_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_967_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_968_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_968_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_969_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_969_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_970_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_970_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_971_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_971_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_972_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_972_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_973_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_973_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_974_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_974_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_975_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_975_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_976_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_976_house_no_houseside_right_travel_right_notentering_spikey_hat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_977_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_977_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_978_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_978_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_979_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_979_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_980_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_980_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_981_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_981_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_982_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_982_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_983_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_983_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_984_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_984_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_985_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_985_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_986_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_986_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_987_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_987_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_988_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_988_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_989_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_989_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_990_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_990_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_991_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_991_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_992_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_992_house_no_houseside_right_travel_right_notentering_spikey_hat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_993_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_993_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_994_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_994_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_995_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_995_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_996_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_996_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_997_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_997_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_998_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_998_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_999_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_999_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_1000_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_1000_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_1001_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_1001_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_1002_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_1002_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_1003_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_1003_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_1004_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_1004_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_1005_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_1005_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_1006_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_1006_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_1007_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_1007_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_1008_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_1008_house_no_houseside_right_travel_right_notentering_spikey_nohat_bowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_1009_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4', 'path': 'stim_1009_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_1010_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4', 'path': 'stim_1010_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_1011_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4', 'path': 'stim_1011_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_1012_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4', 'path': 'stim_1012_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_1013_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4', 'path': 'stim_1013_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_1014_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4', 'path': 'stim_1014_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_1015_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4', 'path': 'stim_1015_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_1016_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4', 'path': 'stim_1016_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_rotate_notwiggly_arc_purple.mp4'},
    {'name': 'stim_1017_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4', 'path': 'stim_1017_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_orange.mp4'},
    {'name': 'stim_1018_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4', 'path': 'stim_1018_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_straight_purple.mp4'},
    {'name': 'stim_1019_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4', 'path': 'stim_1019_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_orange.mp4'},
    {'name': 'stim_1020_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4', 'path': 'stim_1020_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_wiggly_arc_purple.mp4'},
    {'name': 'stim_1021_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4', 'path': 'stim_1021_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_orange.mp4'},
    {'name': 'stim_1022_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4', 'path': 'stim_1022_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_straight_purple.mp4'},
    {'name': 'stim_1023_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4', 'path': 'stim_1023_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_orange.mp4'},
    {'name': 'stim_1024_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4', 'path': 'stim_1024_house_no_houseside_right_travel_right_notentering_spikey_nohat_nobowtie_norotate_notwiggly_arc_purple.mp4'},
    {'name': 'conditions/BC1_Order1Phase1_high.csv', 'path': 'conditions/BC1_Order1Phase1_high.csv'},
    {'name': 'conditions/BC1_Order1Phase1_low.csv', 'path': 'conditions/BC1_Order1Phase1_low.csv'},
    {'name': 'conditions/BC1_Order1Phase2_high.csv', 'path': 'conditions/BC1_Order1Phase2_high.csv'},
    {'name': 'conditions/BC1_Order1Phase2_low.csv', 'path': 'conditions/BC1_Order1Phase2_low.csv'},
    {'name': 'conditions/BC1_Order1Phase3_high.csv', 'path': 'conditions/BC1_Order1Phase3_high.csv'},
    {'name': 'conditions/BC1_Order1Phase3_low.csv', 'path': 'conditions/BC1_Order1Phase3_low.csv'},
    {'name': 'conditions/BC1_Order2Phase1_high.csv', 'path': 'conditions/BC1_Order2Phase1_high.csv'},
    {'name': 'conditions/BC1_Order2Phase1_low.csv', 'path': 'conditions/BC1_Order2Phase1_low.csv'},
    {'name': 'conditions/BC1_Order2Phase2_high.csv', 'path': 'conditions/BC1_Order2Phase2_high.csv'},
    {'name': 'conditions/BC1_Order2Phase2_low.csv', 'path': 'conditions/BC1_Order2Phase2_low.csv'},
    {'name': 'conditions/BC1_Order2Phase3_high.csv', 'path': 'conditions/BC1_Order2Phase3_high.csv'},
    {'name': 'conditions/BC1_Order2Phase3_low.csv', 'path': 'conditions/BC1_Order2Phase3_low.csv'},
    {'name': 'conditions/BC1_Order3Phase1_high.csv', 'path': 'conditions/BC1_Order3Phase1_high.csv'},
    {'name': 'conditions/BC1_Order3Phase1_low.csv', 'path': 'conditions/BC1_Order3Phase1_low.csv'},
    {'name': 'conditions/BC1_Order3Phase2_high.csv', 'path': 'conditions/BC1_Order3Phase2_high.csv'},
    {'name': 'conditions/BC1_Order3Phase2_low.csv', 'path': 'conditions/BC1_Order3Phase2_low.csv'},
    {'name': 'conditions/BC1_Order3Phase3_high.csv', 'path': 'conditions/BC1_Order3Phase3_high.csv'},
    {'name': 'conditions/BC1_Order3Phase3_low.csv', 'path': 'conditions/BC1_Order3Phase3_low.csv'},
    {'name': 'conditions/BC1_Order4Phase1_high.csv', 'path': 'conditions/BC1_Order4Phase1_high.csv'},
    {'name': 'conditions/BC1_Order4Phase1_low.csv', 'path': 'conditions/BC1_Order4Phase1_low.csv'},
    {'name': 'conditions/BC1_Order4Phase2_high.csv', 'path': 'conditions/BC1_Order4Phase2_high.csv'},
    {'name': 'conditions/BC1_Order4Phase2_low.csv', 'path': 'conditions/BC1_Order4Phase2_low.csv'},
    {'name': 'conditions/BC1_Order4Phase3_high.csv', 'path': 'conditions/BC1_Order4Phase3_high.csv'},
    {'name': 'conditions/BC1_Order4Phase3_low.csv', 'path': 'conditions/BC1_Order4Phase3_low.csv'},
    {'name': 'conditions/BC1_Order5Phase1_high.csv', 'path': 'conditions/BC1_Order5Phase1_high.csv'},
    {'name': 'conditions/BC1_Order5Phase1_low.csv', 'path': 'conditions/BC1_Order5Phase1_low.csv'},
    {'name': 'conditions/BC1_Order5Phase2_high.csv', 'path': 'conditions/BC1_Order5Phase2_high.csv'},
    {'name': 'conditions/BC1_Order5Phase2_low.csv', 'path': 'conditions/BC1_Order5Phase2_low.csv'},
    {'name': 'conditions/BC1_Order5Phase3_high.csv', 'path': 'conditions/BC1_Order5Phase3_high.csv'},
    {'name': 'conditions/BC1_Order5Phase3_low.csv', 'path': 'conditions/BC1_Order5Phase3_low.csv'},
    {'name': 'conditions/BC1_Order6Phase1_high.csv', 'path': 'conditions/BC1_Order6Phase1_high.csv'},
    {'name': 'conditions/BC1_Order6Phase1_low.csv', 'path': 'conditions/BC1_Order6Phase1_low.csv'},
    {'name': 'conditions/BC1_Order6Phase2_high.csv', 'path': 'conditions/BC1_Order6Phase2_high.csv'},
    {'name': 'conditions/BC1_Order6Phase2_low.csv', 'path': 'conditions/BC1_Order6Phase2_low.csv'},
    {'name': 'conditions/BC1_Order6Phase3_high.csv', 'path': 'conditions/BC1_Order6Phase3_high.csv'},
    {'name': 'conditions/BC1_Order6Phase3_low.csv', 'path': 'conditions/BC1_Order6Phase3_low.csv'},
    {'name': 'conditions/BC1_Order7Phase1_high.csv', 'path': 'conditions/BC1_Order7Phase1_high.csv'},
    {'name': 'conditions/BC1_Order7Phase1_low.csv', 'path': 'conditions/BC1_Order7Phase1_low.csv'},
    {'name': 'conditions/BC1_Order7Phase2_high.csv', 'path': 'conditions/BC1_Order7Phase2_high.csv'},
    {'name': 'conditions/BC1_Order7Phase2_low.csv', 'path': 'conditions/BC1_Order7Phase2_low.csv'},
    {'name': 'conditions/BC1_Order7Phase3_high.csv', 'path': 'conditions/BC1_Order7Phase3_high.csv'},
    {'name': 'conditions/BC1_Order7Phase3_low.csv', 'path': 'conditions/BC1_Order7Phase3_low.csv'},
    {'name': 'conditions/BC1_Order8Phase1_high.csv', 'path': 'conditions/BC1_Order8Phase1_high.csv'},
    {'name': 'conditions/BC1_Order8Phase1_low.csv', 'path': 'conditions/BC1_Order8Phase1_low.csv'},
    {'name': 'conditions/BC1_Order8Phase2_high.csv', 'path': 'conditions/BC1_Order8Phase2_high.csv'},
    {'name': 'conditions/BC1_Order8Phase2_low.csv', 'path': 'conditions/BC1_Order8Phase2_low.csv'},
    {'name': 'conditions/BC1_Order8Phase3_high.csv', 'path': 'conditions/BC1_Order8Phase3_high.csv'},
    {'name': 'conditions/BC1_Order8Phase3_low.csv', 'path': 'conditions/BC1_Order8Phase3_low.csv'},
    {'name': 'VocabTeach_conditions.xlsx', 'path': 'VocabTeach_conditions.xlsx'},
    {'name': 'survey_0f1c2478-3c09-413b-b94e-1be1b2b5bbe2.json', 'path': 'survey_0f1c2478-3c09-413b-b94e-1be1b2b5bbe2.json'},
    {'name': 'survey_b5ab1e52-46c4-40a0-ac3e-c74d34b65587.json', 'path': 'survey_b5ab1e52-46c4-40a0-ac3e-c74d34b65587.json'},
    {'name': 'survey_f7291667-0c2a-430c-905c-2b66c8edc1df.json', 'path': 'survey_f7291667-0c2a-430c-905c-2b66c8edc1df.json'},
    {'name': 'vocab_orange.png', 'path': 'vocab_orange.png'},
    {'name': 'vocab_purple.png', 'path': 'vocab_purple.png'},
    {'name': 'vocab_smooth_colourless.png', 'path': 'vocab_smooth_colourless.png'},
    {'name': 'vocab_spiky_colourless.png', 'path': 'vocab_spiky_colourless.png'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.5';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  psychoJS.setRedirectUrls('https://upenn.sona-systems.com/webstudy_credit.aspx?experiment_id=1707&credit_token=5ba8c251926449f5aa5f33e452a2c57d&survey_code=XXXX', '');


  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var prewelcomeClock;
var prewelcome_text;
var continue_prewelcome;
var welcome_and_instructionsClock;
var welcome_text;
var continue_welcome;
var instructions2Clock;
var welcome_text_2;
var continue_welcome_2;
var select_orderClock;
var order_number;
var condition;
var assignment;
var phase1_conditions;
var phase2_conditions;
var phase3_conditions;
var instructions_vocabClock;
var instructions_text_p1_2;
var start_exposure_p1_2;
var vocab_teachingClock;
var vocab_teaching_image;
var vocab_teaching_word;
var vocab_next_button;
var vocab_quizClock;
var vocab_quiz_image;
var vocab_quiz_prompt;
var quiz_spickle;
var quiz_smoodle;
var quiz_purpun;
var quiz_oran;
var vocab_quiz_feedback;
var instructions_exposureClock;
var instructions_text_p1;
var start_exposure_p1;
var fix_crossClock;
var fixation;
var participant_response;
var feedback_text;
var feedback_colour;
var response_is_correct;
var passiveExposureRoutineClock;
var mp4_passive_p1Clock;
var mp4_passive_p1;
var sentence_passive_p1;
var continue_passive_p1;
var chooseSentenceRoutine_AttentionClock;
var mp4_choose_p1Clock;
var mp4_choose_p1;
var choose_prompt_p1;
var choose_left_p1;
var choose_right_p1;
var matchRoutine_EvaluationClock;
var mp4_match_p1Clock;
var mp4_match_p1;
var match_prompt_p1;
var sentence_match_p1;
var match_yes_p1;
var match_no_p1;
var feedback_exposureClock;
var feedback_message;
var passiveExposureRoutine2Clock;
var mp4_passive_p2Clock;
var mp4_passive_p2;
var sentence_passive_p2;
var continue_passive_p2;
var chooseSentenceRoutine_Attention2Clock;
var mp4_choose_p2Clock;
var mp4_choose_p2;
var choose_prompt_p2;
var choose_left_p2;
var choose_right_p2;
var matchRoutine_Evaluation2Clock;
var mp4_match_p2Clock;
var mp4_match_p2;
var match_prompt_p2;
var sentence_match_p2;
var match_yes_p2;
var match_no_p2;
var test_instructionsClock;
var instructions_text_p3;
var start_test_p3;
var p3_fix_crossClock;
var fixation_p3;
var matchRoutine_EvaluationTestClock;
var mp4_match_p3Clock;
var mp4_match_p3;
var match_prompt_p3;
var sentence_match_p3;
var match_no_p3;
var match_yes_p3;
var sentenceBuildRoutine_TestClock;
var mp4_build_testClock;
var mp4_build_test;
var build_prompt_test_text;
var built_sentence_test;
var word_spickle_test;
var word_smoodle_test;
var word_impo_test;
var word_ulpa_test;
var word_brank_test;
var word_nibrank_test;
var word_swoot_test;
var word_strat_test;
var word_roroto_test;
var word_nonoro_test;
var word_purpun_test;
var word_oran_test;
var word_muvu_test;
var undo_build_test;
var clear_build_test;
var submit_build_test;
var build_warningmessage_text;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "prewelcome"
  prewelcomeClock = new util.Clock();
  prewelcome_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'prewelcome_text',
    text: 'Welcome!\n\nIn this study you will learn an alien language and be tested on your knowledge of it.\n\nPlease click “Continue” when you’re ready.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.02], draggable: false, height: 0.032,  wrapWidth: 1.25, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  continue_prewelcome = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'continue_prewelcome',
    text: 'Continue',
    font: 'Arial',
    pos: [0, (- 0.37)],
    size: [0.24, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -1,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  continue_prewelcome.clock = new util.Clock();
  
  // Initialize components for Routine "welcome_and_instructions"
  welcome_and_instructionsClock = new util.Clock();
  welcome_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'welcome_text',
    text: 'Welcome! Thank you for joining us.\n\nYou are here because we have made contact with alien life, and you have been selected to represent Earth in meetings with them. Congratulations on this prestigious appointment!\n\nIn order to fulfil your mission, however, you will need to learn the language of these aliens. We are going to start that learning process today.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.02], draggable: false, height: 0.032,  wrapWidth: 1.25, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  continue_welcome = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'continue_welcome',
    text: 'Continue',
    font: 'Arial',
    pos: [0, (- 0.37)],
    size: [0.24, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -1,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  continue_welcome.clock = new util.Clock();
  
  // Initialize components for Routine "instructions2"
  instructions2Clock = new util.Clock();
  welcome_text_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'welcome_text_2',
    text: 'Please pay close attention to the learning app to figure out how the language works! For some screens you will be shown a scene and a sentence to go with it. In others you will be asked to choose which sentence goes with which scene to test your knowledge, or asked whether a sentence matches the scene shown. Finally you will be asked to produce sentences of your own.\n\nPlease do NOT take any notes. It is important to learn through observation; and you will not be able to carry notes with you on your mission.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.02], draggable: false, height: 0.032,  wrapWidth: 1.25, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  continue_welcome_2 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'continue_welcome_2',
    text: 'Continue',
    font: 'Arial',
    pos: [0, (- 0.37)],
    size: [0.24, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -1,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  continue_welcome_2.clock = new util.Clock();
  
  // Initialize components for Routine "select_order"
  select_orderClock = new util.Clock();
  // Run 'Begin Experiment' code from select_order_files
  // Randomly assign one of 10 orders.
  order_number = Math.floor(Math.random() * 8) + 1;
  
  // Randomly assign the between-participant condition.
  condition = Math.random() < 0.5 ? "high" : "low";
  
  // Store the assignment in the data.
  assignment = `Order${order_number}_${condition}`;
  
  expInfo["order"] = order_number;
  expInfo["condition"] = condition;
  expInfo["assignment"] = assignment;
  
  // Select the three files belonging to the same assignment.
  phase1_conditions =
      `conditions/BC1_Order${order_number}Phase1_${condition}.csv`;
  
  phase2_conditions =
      `conditions/BC1_Order${order_number}Phase2_${condition}.csv`;
  
  phase3_conditions =
      `conditions/BC1_Order${order_number}Phase3_${condition}.csv`;
  // Initialize components for Routine "instructions_vocab"
  instructions_vocabClock = new util.Clock();
  instructions_text_p1_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'instructions_text_p1_2',
    text: 'First you will learn a few words from the language.\n\nOn each screen, look carefully at the picture and the word shown beneath it. Click “Next” when you are ready to continue.\n\nAfterwards, you will complete a short quiz in which you select the word that matches each picture.\n\nPlease try to remember each word. Click “Start” when you are ready.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.02], draggable: false, height: 0.032,  wrapWidth: 1.25, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  start_exposure_p1_2 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'start_exposure_p1_2',
    text: 'Start',
    font: 'Arial',
    pos: [0, (- 0.37)],
    size: [0.24, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -1,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  start_exposure_p1_2.clock = new util.Clock();
  
  // Initialize components for Routine "vocab_teaching"
  vocab_teachingClock = new util.Clock();
  vocab_teaching_image = new visual.ImageStim({
    win : psychoJS.window,
    name : 'vocab_teaching_image', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0.1], 
    draggable: false,
    size : [1, 0.65],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  vocab_teaching_word = new visual.TextStim({
    win: psychoJS.window,
    name: 'vocab_teaching_word',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.32)], draggable: false, height: 0.075,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -1.0 
  });
  
  vocab_next_button = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'vocab_next_button',
    text: 'Next',
    font: 'Arial',
    pos: [0.45, (- 0.43)],
    size: [0.25, 0.1],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -2,
    letterHeight: 0.035,
    bold: true,
    italic: false,
  });
  vocab_next_button.clock = new util.Clock();
  
  // Initialize components for Routine "vocab_quiz"
  vocab_quizClock = new util.Clock();
  vocab_quiz_image = new visual.ImageStim({
    win : psychoJS.window,
    name : 'vocab_quiz_image', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0.22], 
    draggable: false,
    size : [0.65, 0.43],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  vocab_quiz_prompt = new visual.TextStim({
    win: psychoJS.window,
    name: 'vocab_quiz_prompt',
    text: 'Which word matches this picture?',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.03)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -1.0 
  });
  
  quiz_spickle = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'quiz_spickle',
    text: 'spickle',
    font: 'Arial',
    pos: [(- 0.15), (- 0.16)],
    size: [0.25, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -2,
    letterHeight: 0.025,
    bold: true,
    italic: false,
  });
  quiz_spickle.clock = new util.Clock();
  
  quiz_smoodle = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'quiz_smoodle',
    text: 'smoodle',
    font: 'Arial',
    pos: [0.15, (- 0.16)],
    size: [0.25, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -3,
    letterHeight: 0.025,
    bold: true,
    italic: false,
  });
  quiz_smoodle.clock = new util.Clock();
  
  quiz_purpun = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'quiz_purpun',
    text: 'purpun',
    font: 'Arial',
    pos: [(- 0.15), (- 0.29)],
    size: [0.25, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -4,
    letterHeight: 0.025,
    bold: true,
    italic: false,
  });
  quiz_purpun.clock = new util.Clock();
  
  quiz_oran = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'quiz_oran',
    text: 'oran',
    font: 'Arial',
    pos: [0.15, (- 0.29)],
    size: [0.25, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -5,
    letterHeight: 0.025,
    bold: true,
    italic: false,
  });
  quiz_oran.clock = new util.Clock();
  
  vocab_quiz_feedback = new visual.TextStim({
    win: psychoJS.window,
    name: 'vocab_quiz_feedback',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.43)], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -6.0 
  });
  
  // Initialize components for Routine "instructions_exposure"
  instructions_exposureClock = new util.Clock();
  instructions_text_p1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'instructions_text_p1',
    text: 'You will see a series of screens with scenes and sentences that go with them. Pay attention in each case and try to figure out how the language works! On some screens you will be asked to make a choice of which sentence goes best with a scene, or to say whether or not a sentence matches the scene shown.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.02], draggable: false, height: 0.032,  wrapWidth: 1.25, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  start_exposure_p1 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'start_exposure_p1',
    text: 'Start',
    font: 'Arial',
    pos: [0, (- 0.37)],
    size: [0.24, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -1,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  start_exposure_p1.clock = new util.Clock();
  
  // Initialize components for Routine "fix_cross"
  fix_crossClock = new util.Clock();
  fixation = new visual.TextStim({
    win: psychoJS.window,
    name: 'fixation',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.065,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Run 'Begin Experiment' code from reset_participant_response
  participant_response = "";
  feedback_text = "";
  feedback_colour = "#FFFFFF";
  response_is_correct = false;
  // Initialize components for Routine "passiveExposureRoutine"
  passiveExposureRoutineClock = new util.Clock();
  mp4_passive_p1Clock = new util.Clock();
  mp4_passive_p1 = new visual.MovieStim({
    win: psychoJS.window,
    movie: null,
    name: 'mp4_passive_p1',
    units: psychoJS.window.units,
    pos: [0, 0.18],
    anchor: 'center',
    size: [0.65, 0.40625],
    ori: 0.0,
    opacity: null,
    loop: true,
    noAudio: true,
    depth: -1
  })
  sentence_passive_p1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'sentence_passive_p1',
    text: '',
    font: 'Arial',
    units: 'height', 
    pos: [0, (- 0.23)], draggable: false, height: 0.034,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -2.0 
  });
  
  continue_passive_p1 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'continue_passive_p1',
    text: 'Continue',
    font: 'Arial',
    pos: [0, (- 0.39)],
    size: [0.22, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -3,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  continue_passive_p1.clock = new util.Clock();
  
  // Initialize components for Routine "chooseSentenceRoutine_Attention"
  chooseSentenceRoutine_AttentionClock = new util.Clock();
  mp4_choose_p1Clock = new util.Clock();
  mp4_choose_p1 = new visual.MovieStim({
    win: psychoJS.window,
    movie: null,
    name: 'mp4_choose_p1',
    units: psychoJS.window.units,
    pos: [0, 0.18],
    anchor: 'center',
    size: [0.65, 0.40625],
    ori: 0.0,
    opacity: null,
    loop: true,
    noAudio: true,
    depth: -1
  })
  choose_prompt_p1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'choose_prompt_p1',
    text: 'Which sentence describes the animation?',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.1)], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -2.0 
  });
  
  choose_left_p1 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'choose_left_p1',
    text: '',
    font: 'Arial',
    pos: [(- 0.3), (- 0.28)],
    size: [0.55, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: 'height',
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -3,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  choose_left_p1.clock = new util.Clock();
  
  choose_right_p1 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'choose_right_p1',
    text: '',
    font: 'Arial',
    pos: [0.3, (- 0.28)],
    size: [0.55, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: 'height',
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -4,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  choose_right_p1.clock = new util.Clock();
  
  // Initialize components for Routine "matchRoutine_Evaluation"
  matchRoutine_EvaluationClock = new util.Clock();
  mp4_match_p1Clock = new util.Clock();
  mp4_match_p1 = new visual.MovieStim({
    win: psychoJS.window,
    movie: null,
    name: 'mp4_match_p1',
    units: psychoJS.window.units,
    pos: [0, 0.18],
    anchor: 'center',
    size: [0.65, 0.40625],
    ori: 0.0,
    opacity: null,
    loop: true,
    noAudio: true,
    depth: -1
  })
  match_prompt_p1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'match_prompt_p1',
    text: 'Does this sentence describe the animation?',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.08)], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -2.0 
  });
  
  sentence_match_p1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'sentence_match_p1',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.23)], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -3.0 
  });
  
  match_yes_p1 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'match_yes_p1',
    text: 'Yes',
    font: 'Arial',
    pos: [(- 0.18), (- 0.36)],
    size: [0.25, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -4,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  match_yes_p1.clock = new util.Clock();
  
  match_no_p1 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'match_no_p1',
    text: 'No',
    font: 'Arial',
    pos: [0.18, (- 0.36)],
    size: [0.25, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -5,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  match_no_p1.clock = new util.Clock();
  
  // Initialize components for Routine "feedback_exposure"
  feedback_exposureClock = new util.Clock();
  feedback_message = new visual.TextStim({
    win: psychoJS.window,
    name: 'feedback_message',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.07,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: 1.0,
    depth: -1.0 
  });
  
  // Initialize components for Routine "passiveExposureRoutine2"
  passiveExposureRoutine2Clock = new util.Clock();
  mp4_passive_p2Clock = new util.Clock();
  mp4_passive_p2 = new visual.MovieStim({
    win: psychoJS.window,
    movie: null,
    name: 'mp4_passive_p2',
    units: psychoJS.window.units,
    pos: [0, 0.18],
    anchor: 'center',
    size: [0.65, 0.40625],
    ori: 0.0,
    opacity: null,
    loop: true,
    noAudio: true,
    depth: -1
  })
  sentence_passive_p2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'sentence_passive_p2',
    text: '',
    font: 'Arial',
    units: 'height', 
    pos: [0, (- 0.23)], draggable: false, height: 0.034,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -2.0 
  });
  
  continue_passive_p2 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'continue_passive_p2',
    text: 'Continue',
    font: 'Arial',
    pos: [0, (- 0.39)],
    size: [0.22, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -3,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  continue_passive_p2.clock = new util.Clock();
  
  // Initialize components for Routine "chooseSentenceRoutine_Attention2"
  chooseSentenceRoutine_Attention2Clock = new util.Clock();
  mp4_choose_p2Clock = new util.Clock();
  mp4_choose_p2 = new visual.MovieStim({
    win: psychoJS.window,
    movie: null,
    name: 'mp4_choose_p2',
    units: psychoJS.window.units,
    pos: [0, 0.18],
    anchor: 'center',
    size: [0.65, 0.40625],
    ori: 0.0,
    opacity: null,
    loop: true,
    noAudio: true,
    depth: -1
  })
  choose_prompt_p2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'choose_prompt_p2',
    text: 'Which sentence describes the animation?',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.1)], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -2.0 
  });
  
  choose_left_p2 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'choose_left_p2',
    text: '',
    font: 'Arial',
    pos: [(- 0.3), (- 0.28)],
    size: [0.55, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: 'height',
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -3,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  choose_left_p2.clock = new util.Clock();
  
  choose_right_p2 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'choose_right_p2',
    text: '',
    font: 'Arial',
    pos: [0.3, (- 0.28)],
    size: [0.55, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: 'height',
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -4,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  choose_right_p2.clock = new util.Clock();
  
  // Initialize components for Routine "matchRoutine_Evaluation2"
  matchRoutine_Evaluation2Clock = new util.Clock();
  mp4_match_p2Clock = new util.Clock();
  mp4_match_p2 = new visual.MovieStim({
    win: psychoJS.window,
    movie: null,
    name: 'mp4_match_p2',
    units: psychoJS.window.units,
    pos: [0, 0.18],
    anchor: 'center',
    size: [0.65, 0.40625],
    ori: 0.0,
    opacity: null,
    loop: true,
    noAudio: true,
    depth: -1
  })
  match_prompt_p2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'match_prompt_p2',
    text: 'Does this sentence describe the animation?',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.08)], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -2.0 
  });
  
  sentence_match_p2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'sentence_match_p2',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.23)], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -3.0 
  });
  
  match_yes_p2 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'match_yes_p2',
    text: 'Yes',
    font: 'Arial',
    pos: [(- 0.18), (- 0.36)],
    size: [0.25, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -4,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  match_yes_p2.clock = new util.Clock();
  
  match_no_p2 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'match_no_p2',
    text: 'No',
    font: 'Arial',
    pos: [0.18, (- 0.36)],
    size: [0.25, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -5,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  match_no_p2.clock = new util.Clock();
  
  // Initialize components for Routine "test_instructions"
  test_instructionsClock = new util.Clock();
  instructions_text_p3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'instructions_text_p3',
    text: 'Now it’s time for you to also produce your own sentences! In each case you will be shown a screen and will have buttons to click on to make a sentence. If you want to remove a word from your sentence, just click ‘undo’.\n\nIf you’re not sure, please just try your best!',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.02], draggable: false, height: 0.032,  wrapWidth: 1.25, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  start_test_p3 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'start_test_p3',
    text: 'Continue',
    font: 'Arial',
    pos: [0, (- 0.37)],
    size: [0.24, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -1,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  start_test_p3.clock = new util.Clock();
  
  // Initialize components for Routine "p3_fix_cross"
  p3_fix_crossClock = new util.Clock();
  fixation_p3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'fixation_p3',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.065,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "matchRoutine_EvaluationTest"
  matchRoutine_EvaluationTestClock = new util.Clock();
  mp4_match_p3Clock = new util.Clock();
  mp4_match_p3 = new visual.MovieStim({
    win: psychoJS.window,
    movie: null,
    name: 'mp4_match_p3',
    units: psychoJS.window.units,
    pos: [0, 0.18],
    anchor: 'center',
    size: [0.65, 0.40625],
    ori: 0.0,
    opacity: null,
    loop: true,
    noAudio: true,
    depth: -1
  })
  match_prompt_p3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'match_prompt_p3',
    text: 'Does this sentence describe the animation?',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.08)], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -2.0 
  });
  
  sentence_match_p3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'sentence_match_p3',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.23)], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -3.0 
  });
  
  match_no_p3 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'match_no_p3',
    text: 'No',
    font: 'Arial',
    pos: [0.18, (- 0.36)],
    size: [0.25, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -4,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  match_no_p3.clock = new util.Clock();
  
  match_yes_p3 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'match_yes_p3',
    text: 'Yes',
    font: 'Arial',
    pos: [(- 0.18), (- 0.36)],
    size: [0.25, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -5,
    letterHeight: 0.028,
    bold: true,
    italic: false,
  });
  match_yes_p3.clock = new util.Clock();
  
  // Initialize components for Routine "sentenceBuildRoutine_Test"
  sentenceBuildRoutine_TestClock = new util.Clock();
  mp4_build_testClock = new util.Clock();
  mp4_build_test = new visual.MovieStim({
    win: psychoJS.window,
    movie: null,
    name: 'mp4_build_test',
    units: psychoJS.window.units,
    pos: [0, 0.18],
    anchor: 'center',
    size: [0.65, 0.40625],
    ori: 0.0,
    opacity: null,
    loop: true,
    noAudio: true,
    depth: -1
  })
  build_prompt_test_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'build_prompt_test_text',
    text: 'Select the words to build a sentence describing the animation.',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.065)], draggable: false, height: 0.035,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1.0,
    depth: -2.0 
  });
  
  built_sentence_test = new visual.TextStim({
    win: psychoJS.window,
    name: 'built_sentence_test',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.0115)], draggable: false, height: 0.035,  wrapWidth: 1.35, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -3.0 
  });
  
  word_spickle_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_spickle_test',
    text: 'spickle',
    font: 'Arial',
    pos: [(- 0.44), (- 0.18)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -4,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_spickle_test.clock = new util.Clock();
  
  word_smoodle_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_smoodle_test',
    text: 'smoodle',
    font: 'Arial',
    pos: [(- 0.22), (- 0.18)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -5,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_smoodle_test.clock = new util.Clock();
  
  word_impo_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_impo_test',
    text: 'impo',
    font: 'Arial',
    pos: [0, (- 0.18)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -6,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_impo_test.clock = new util.Clock();
  
  word_ulpa_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_ulpa_test',
    text: 'ulpa',
    font: 'Arial',
    pos: [0.22, (- 0.18)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -7,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_ulpa_test.clock = new util.Clock();
  
  word_brank_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_brank_test',
    text: 'brank',
    font: 'Arial',
    pos: [0.44, (- 0.18)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -8,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_brank_test.clock = new util.Clock();
  
  word_nibrank_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_nibrank_test',
    text: 'nibrank',
    font: 'Arial',
    pos: [(- 0.44), (- 0.245)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -9,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_nibrank_test.clock = new util.Clock();
  
  word_swoot_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_swoot_test',
    text: 'swoot',
    font: 'Arial',
    pos: [(- 0.22), (- 0.245)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -10,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_swoot_test.clock = new util.Clock();
  
  word_strat_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_strat_test',
    text: 'strat',
    font: 'Arial',
    pos: [0, (- 0.245)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -11,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_strat_test.clock = new util.Clock();
  
  word_roroto_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_roroto_test',
    text: 'roroto',
    font: 'Arial',
    pos: [0.22, (- 0.245)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -12,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_roroto_test.clock = new util.Clock();
  
  word_nonoro_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_nonoro_test',
    text: 'nonoro',
    font: 'Arial',
    pos: [0.44, (- 0.245)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -13,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_nonoro_test.clock = new util.Clock();
  
  word_purpun_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_purpun_test',
    text: 'purpun',
    font: 'Arial',
    pos: [(- 0.22), (- 0.31)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -14,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_purpun_test.clock = new util.Clock();
  
  word_oran_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_oran_test',
    text: 'oran',
    font: 'Arial',
    pos: [0, (- 0.31)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -15,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_oran_test.clock = new util.Clock();
  
  word_muvu_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'word_muvu_test',
    text: 'muvu',
    font: 'Arial',
    pos: [0.22, (- 0.31)],
    size: [0.2, 0.05],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -16,
    letterHeight: 0.016,
    bold: true,
    italic: false,
  });
  word_muvu_test.clock = new util.Clock();
  
  undo_build_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'undo_build_test',
    text: 'Undo',
    font: 'Arial',
    pos: [(- 0.34), (- 0.405)],
    size: [0.25, 0.065],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -17,
    letterHeight: 0.024,
    bold: true,
    italic: false,
  });
  undo_build_test.clock = new util.Clock();
  
  clear_build_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'clear_build_test',
    text: 'Clear',
    font: 'Arial',
    pos: [0, (- 0.405)],
    size: [0.25, 0.065],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgrey',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -18,
    letterHeight: 0.024,
    bold: true,
    italic: false,
  });
  clear_build_test.clock = new util.Clock();
  
  submit_build_test = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'submit_build_test',
    text: 'Submit',
    font: 'Arial',
    pos: [0.34, (- 0.405)],
    size: [0.25, 0.065],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'black',
    fillColor: 'lightgreen',
    borderColor: 'darkgrey',
    colorSpace: 'rgb',
    borderWidth: 0.003,
    opacity: 1.0,
    depth: -19,
    letterHeight: 0.024,
    bold: true,
    italic: false,
  });
  submit_build_test.clock = new util.Clock();
  
  build_warningmessage_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'build_warningmessage_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.475)], draggable: false, height: 0.024,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('darkred'),  opacity: undefined,
    depth: -20.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var prewelcomeMaxDurationReached;
var prewelcomeMaxDuration;
var prewelcomeComponents;
function prewelcomeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'prewelcome' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    prewelcomeClock.reset();
    routineTimer.reset();
    prewelcomeMaxDurationReached = false;
    // update component parameters for each repeat
    // reset continue_prewelcome to account for continued clicks & clear times on/off
    continue_prewelcome.reset()
    psychoJS.experiment.addData('prewelcome.started', globalClock.getTime());
    prewelcomeMaxDuration = null
    // keep track of which components have finished
    prewelcomeComponents = [];
    prewelcomeComponents.push(prewelcome_text);
    prewelcomeComponents.push(continue_prewelcome);
    
    prewelcomeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function prewelcomeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'prewelcome' ---
    // get current time
    t = prewelcomeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *prewelcome_text* updates
    if (t >= 0.0 && prewelcome_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      prewelcome_text.tStart = t;  // (not accounting for frame time here)
      prewelcome_text.frameNStart = frameN;  // exact frame index
      
      prewelcome_text.setAutoDraw(true);
    }
    
    
    // if prewelcome_text is active this frame...
    if (prewelcome_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continue_prewelcome* updates
    if (t >= 3 && continue_prewelcome.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continue_prewelcome.tStart = t;  // (not accounting for frame time here)
      continue_prewelcome.frameNStart = frameN;  // exact frame index
      
      continue_prewelcome.setAutoDraw(true);
    }
    
    
    // if continue_prewelcome is active this frame...
    if (continue_prewelcome.status === PsychoJS.Status.STARTED) {
    }
    
    if (continue_prewelcome.status === PsychoJS.Status.STARTED) {
      // check whether continue_prewelcome has been pressed
      if (continue_prewelcome.isClicked) {
        if (!continue_prewelcome.wasClicked) {
          // store time of first click
          continue_prewelcome.timesOn.push(continue_prewelcome.clock.getTime());
          // store time clicked until
          continue_prewelcome.timesOff.push(continue_prewelcome.clock.getTime());
        } else {
          // update time clicked until;
          continue_prewelcome.timesOff[continue_prewelcome.timesOff.length - 1] = continue_prewelcome.clock.getTime();
        }
        if (!continue_prewelcome.wasClicked) {
          // end routine when continue_prewelcome is clicked
          continueRoutine = false;
          
        }
        // if continue_prewelcome is still clicked next frame, it is not a new click
        continue_prewelcome.wasClicked = true;
      } else {
        // if continue_prewelcome is clicked next frame, it is a new click
        continue_prewelcome.wasClicked = false;
      }
    } else {
      // keep clock at 0 if continue_prewelcome hasn't started / has finished
      continue_prewelcome.clock.reset();
      // if continue_prewelcome is clicked next frame, it is a new click
      continue_prewelcome.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    prewelcomeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function prewelcomeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'prewelcome' ---
    prewelcomeComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('prewelcome.stopped', globalClock.getTime());
    psychoJS.experiment.addData('continue_prewelcome.numClicks', continue_prewelcome.numClicks);
    psychoJS.experiment.addData('continue_prewelcome.timesOn', continue_prewelcome.timesOn);
    psychoJS.experiment.addData('continue_prewelcome.timesOff', continue_prewelcome.timesOff);
    // the Routine "prewelcome" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var PIS_survey;
var PIS_surveyClock;
function PIS_surveyRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'PIS_survey' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    //--- Starting Routine 'PIS_survey' ---
    PIS_survey = new visual.Survey({
        win: psychoJS.window,
        name: 'PIS_survey',
        model: 'survey_0f1c2478-3c09-413b-b94e-1be1b2b5bbe2.json',
    });
    PIS_surveyClock = new util.Clock();
    PIS_survey.setVariables(expInfo, []);
    PIS_survey.setAutoDraw(true);
    PIS_survey.status = PsychoJS.Status.STARTED;
    PIS_survey.isFinished = false;
    PIS_survey.tStart = t;  // (not accounting for frame time here)
    PIS_survey.frameNStart = frameN;  // exact frame index
    return Scheduler.Event.NEXT;
  }
}


function PIS_surveyRoutineEachFrame() {
  return async function () {
    t = PIS_surveyClock.getTime();
    frameN = frameN + 1;  // number of completed frames (so 0 is the first frame)
    // if PIS_survey is completed, move on
    if (PIS_survey.isFinished) {
      PIS_survey.setAutoDraw(false);
      PIS_survey.status = PsychoJS.Status.FINISHED;
      // survey routines are not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      return Scheduler.Event.NEXT;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    return Scheduler.Event.FLIP_REPEAT;
  }
}


function PIS_surveyRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'PIS_survey' ---
    // get data from PIS_survey
    const PIS_surveyResponse =  PIS_survey.getResponse();
    function addRecursively(resp, name) {
        if (resp.constructor === Object) {
            // if resp is an object, add each part as a column
            for (let subquestion in resp) {
                addRecursively(resp[subquestion], `${name}.${subquestion}`);
            }
        } else {
            psychoJS.experiment.addData(name, resp);
        }
    }
    // recursively add survey responses
    addRecursively(PIS_surveyResponse, 'PIS_survey');
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var welcome_and_instructionsMaxDurationReached;
var welcome_and_instructionsMaxDuration;
var welcome_and_instructionsComponents;
function welcome_and_instructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcome_and_instructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    welcome_and_instructionsClock.reset();
    routineTimer.reset();
    welcome_and_instructionsMaxDurationReached = false;
    // update component parameters for each repeat
    // reset continue_welcome to account for continued clicks & clear times on/off
    continue_welcome.reset()
    psychoJS.experiment.addData('welcome_and_instructions.started', globalClock.getTime());
    welcome_and_instructionsMaxDuration = null
    // keep track of which components have finished
    welcome_and_instructionsComponents = [];
    welcome_and_instructionsComponents.push(welcome_text);
    welcome_and_instructionsComponents.push(continue_welcome);
    
    welcome_and_instructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function welcome_and_instructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcome_and_instructions' ---
    // get current time
    t = welcome_and_instructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *welcome_text* updates
    if (t >= 0.0 && welcome_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome_text.tStart = t;  // (not accounting for frame time here)
      welcome_text.frameNStart = frameN;  // exact frame index
      
      welcome_text.setAutoDraw(true);
    }
    
    
    // if welcome_text is active this frame...
    if (welcome_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continue_welcome* updates
    if (t >= 3 && continue_welcome.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continue_welcome.tStart = t;  // (not accounting for frame time here)
      continue_welcome.frameNStart = frameN;  // exact frame index
      
      continue_welcome.setAutoDraw(true);
    }
    
    
    // if continue_welcome is active this frame...
    if (continue_welcome.status === PsychoJS.Status.STARTED) {
    }
    
    if (continue_welcome.status === PsychoJS.Status.STARTED) {
      // check whether continue_welcome has been pressed
      if (continue_welcome.isClicked) {
        if (!continue_welcome.wasClicked) {
          // store time of first click
          continue_welcome.timesOn.push(continue_welcome.clock.getTime());
          // store time clicked until
          continue_welcome.timesOff.push(continue_welcome.clock.getTime());
        } else {
          // update time clicked until;
          continue_welcome.timesOff[continue_welcome.timesOff.length - 1] = continue_welcome.clock.getTime();
        }
        if (!continue_welcome.wasClicked) {
          // end routine when continue_welcome is clicked
          continueRoutine = false;
          
        }
        // if continue_welcome is still clicked next frame, it is not a new click
        continue_welcome.wasClicked = true;
      } else {
        // if continue_welcome is clicked next frame, it is a new click
        continue_welcome.wasClicked = false;
      }
    } else {
      // keep clock at 0 if continue_welcome hasn't started / has finished
      continue_welcome.clock.reset();
      // if continue_welcome is clicked next frame, it is a new click
      continue_welcome.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    welcome_and_instructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcome_and_instructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcome_and_instructions' ---
    welcome_and_instructionsComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('welcome_and_instructions.stopped', globalClock.getTime());
    psychoJS.experiment.addData('continue_welcome.numClicks', continue_welcome.numClicks);
    psychoJS.experiment.addData('continue_welcome.timesOn', continue_welcome.timesOn);
    psychoJS.experiment.addData('continue_welcome.timesOff', continue_welcome.timesOff);
    // the Routine "welcome_and_instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instructions2MaxDurationReached;
var instructions2MaxDuration;
var instructions2Components;
function instructions2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instructions2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instructions2Clock.reset();
    routineTimer.reset();
    instructions2MaxDurationReached = false;
    // update component parameters for each repeat
    // reset continue_welcome_2 to account for continued clicks & clear times on/off
    continue_welcome_2.reset()
    psychoJS.experiment.addData('instructions2.started', globalClock.getTime());
    instructions2MaxDuration = null
    // keep track of which components have finished
    instructions2Components = [];
    instructions2Components.push(welcome_text_2);
    instructions2Components.push(continue_welcome_2);
    
    instructions2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function instructions2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instructions2' ---
    // get current time
    t = instructions2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *welcome_text_2* updates
    if (t >= 0.0 && welcome_text_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome_text_2.tStart = t;  // (not accounting for frame time here)
      welcome_text_2.frameNStart = frameN;  // exact frame index
      
      welcome_text_2.setAutoDraw(true);
    }
    
    
    // if welcome_text_2 is active this frame...
    if (welcome_text_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continue_welcome_2* updates
    if (t >= 3 && continue_welcome_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continue_welcome_2.tStart = t;  // (not accounting for frame time here)
      continue_welcome_2.frameNStart = frameN;  // exact frame index
      
      continue_welcome_2.setAutoDraw(true);
    }
    
    
    // if continue_welcome_2 is active this frame...
    if (continue_welcome_2.status === PsychoJS.Status.STARTED) {
    }
    
    if (continue_welcome_2.status === PsychoJS.Status.STARTED) {
      // check whether continue_welcome_2 has been pressed
      if (continue_welcome_2.isClicked) {
        if (!continue_welcome_2.wasClicked) {
          // store time of first click
          continue_welcome_2.timesOn.push(continue_welcome_2.clock.getTime());
          // store time clicked until
          continue_welcome_2.timesOff.push(continue_welcome_2.clock.getTime());
        } else {
          // update time clicked until;
          continue_welcome_2.timesOff[continue_welcome_2.timesOff.length - 1] = continue_welcome_2.clock.getTime();
        }
        if (!continue_welcome_2.wasClicked) {
          // end routine when continue_welcome_2 is clicked
          continueRoutine = false;
          
        }
        // if continue_welcome_2 is still clicked next frame, it is not a new click
        continue_welcome_2.wasClicked = true;
      } else {
        // if continue_welcome_2 is clicked next frame, it is a new click
        continue_welcome_2.wasClicked = false;
      }
    } else {
      // keep clock at 0 if continue_welcome_2 hasn't started / has finished
      continue_welcome_2.clock.reset();
      // if continue_welcome_2 is clicked next frame, it is a new click
      continue_welcome_2.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    instructions2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instructions2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instructions2' ---
    instructions2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('instructions2.stopped', globalClock.getTime());
    psychoJS.experiment.addData('continue_welcome_2.numClicks', continue_welcome_2.numClicks);
    psychoJS.experiment.addData('continue_welcome_2.timesOn', continue_welcome_2.timesOn);
    psychoJS.experiment.addData('continue_welcome_2.timesOff', continue_welcome_2.timesOff);
    // the Routine "instructions2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var select_orderMaxDurationReached;
var select_orderMaxDuration;
var select_orderComponents;
function select_orderRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'select_order' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    select_orderClock.reset();
    routineTimer.reset();
    select_orderMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('select_order.started', globalClock.getTime());
    select_orderMaxDuration = null
    // keep track of which components have finished
    select_orderComponents = [];
    
    select_orderComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function select_orderRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'select_order' ---
    // get current time
    t = select_orderClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    select_orderComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function select_orderRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'select_order' ---
    select_orderComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('select_order.stopped', globalClock.getTime());
    // the Routine "select_order" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instructions_vocabMaxDurationReached;
var instructions_vocabMaxDuration;
var instructions_vocabComponents;
function instructions_vocabRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instructions_vocab' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instructions_vocabClock.reset();
    routineTimer.reset();
    instructions_vocabMaxDurationReached = false;
    // update component parameters for each repeat
    // reset start_exposure_p1_2 to account for continued clicks & clear times on/off
    start_exposure_p1_2.reset()
    psychoJS.experiment.addData('instructions_vocab.started', globalClock.getTime());
    instructions_vocabMaxDuration = null
    // keep track of which components have finished
    instructions_vocabComponents = [];
    instructions_vocabComponents.push(instructions_text_p1_2);
    instructions_vocabComponents.push(start_exposure_p1_2);
    
    instructions_vocabComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function instructions_vocabRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instructions_vocab' ---
    // get current time
    t = instructions_vocabClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *instructions_text_p1_2* updates
    if (t >= 0.0 && instructions_text_p1_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instructions_text_p1_2.tStart = t;  // (not accounting for frame time here)
      instructions_text_p1_2.frameNStart = frameN;  // exact frame index
      
      instructions_text_p1_2.setAutoDraw(true);
    }
    
    
    // if instructions_text_p1_2 is active this frame...
    if (instructions_text_p1_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *start_exposure_p1_2* updates
    if (t >= 3 && start_exposure_p1_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      start_exposure_p1_2.tStart = t;  // (not accounting for frame time here)
      start_exposure_p1_2.frameNStart = frameN;  // exact frame index
      
      start_exposure_p1_2.setAutoDraw(true);
    }
    
    
    // if start_exposure_p1_2 is active this frame...
    if (start_exposure_p1_2.status === PsychoJS.Status.STARTED) {
    }
    
    if (start_exposure_p1_2.status === PsychoJS.Status.STARTED) {
      // check whether start_exposure_p1_2 has been pressed
      if (start_exposure_p1_2.isClicked) {
        if (!start_exposure_p1_2.wasClicked) {
          // store time of first click
          start_exposure_p1_2.timesOn.push(start_exposure_p1_2.clock.getTime());
          // store time clicked until
          start_exposure_p1_2.timesOff.push(start_exposure_p1_2.clock.getTime());
        } else {
          // update time clicked until;
          start_exposure_p1_2.timesOff[start_exposure_p1_2.timesOff.length - 1] = start_exposure_p1_2.clock.getTime();
        }
        if (!start_exposure_p1_2.wasClicked) {
          // end routine when start_exposure_p1_2 is clicked
          continueRoutine = false;
          
        }
        // if start_exposure_p1_2 is still clicked next frame, it is not a new click
        start_exposure_p1_2.wasClicked = true;
      } else {
        // if start_exposure_p1_2 is clicked next frame, it is a new click
        start_exposure_p1_2.wasClicked = false;
      }
    } else {
      // keep clock at 0 if start_exposure_p1_2 hasn't started / has finished
      start_exposure_p1_2.clock.reset();
      // if start_exposure_p1_2 is clicked next frame, it is a new click
      start_exposure_p1_2.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    instructions_vocabComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instructions_vocabRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instructions_vocab' ---
    instructions_vocabComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('instructions_vocab.stopped', globalClock.getTime());
    psychoJS.experiment.addData('start_exposure_p1_2.numClicks', start_exposure_p1_2.numClicks);
    psychoJS.experiment.addData('start_exposure_p1_2.timesOn', start_exposure_p1_2.timesOn);
    psychoJS.experiment.addData('start_exposure_p1_2.timesOff', start_exposure_p1_2.timesOff);
    // the Routine "instructions_vocab" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var vocabTeachingLoop;
function vocabTeachingLoopLoopBegin(vocabTeachingLoopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    vocabTeachingLoop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'VocabTeach_conditions.xlsx',
      seed: undefined, name: 'vocabTeachingLoop'
    });
    psychoJS.experiment.addLoop(vocabTeachingLoop); // add the loop to the experiment
    currentLoop = vocabTeachingLoop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    vocabTeachingLoop.forEach(function() {
      snapshot = vocabTeachingLoop.getSnapshot();
    
      vocabTeachingLoopLoopScheduler.add(importConditions(snapshot));
      vocabTeachingLoopLoopScheduler.add(vocab_teachingRoutineBegin(snapshot));
      vocabTeachingLoopLoopScheduler.add(vocab_teachingRoutineEachFrame());
      vocabTeachingLoopLoopScheduler.add(vocab_teachingRoutineEnd(snapshot));
      vocabTeachingLoopLoopScheduler.add(vocabTeachingLoopLoopEndIteration(vocabTeachingLoopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function vocabTeachingLoopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(vocabTeachingLoop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function vocabTeachingLoopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var vocabQuizLoop;
function vocabQuizLoopLoopBegin(vocabQuizLoopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    vocabQuizLoop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'VocabTeach_conditions.xlsx',
      seed: undefined, name: 'vocabQuizLoop'
    });
    psychoJS.experiment.addLoop(vocabQuizLoop); // add the loop to the experiment
    currentLoop = vocabQuizLoop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    vocabQuizLoop.forEach(function() {
      snapshot = vocabQuizLoop.getSnapshot();
    
      vocabQuizLoopLoopScheduler.add(importConditions(snapshot));
      vocabQuizLoopLoopScheduler.add(vocab_quizRoutineBegin(snapshot));
      vocabQuizLoopLoopScheduler.add(vocab_quizRoutineEachFrame());
      vocabQuizLoopLoopScheduler.add(vocab_quizRoutineEnd(snapshot));
      vocabQuizLoopLoopScheduler.add(vocabQuizLoopLoopEndIteration(vocabQuizLoopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function vocabQuizLoopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(vocabQuizLoop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function vocabQuizLoopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var Phase1_exp_pt1;
function Phase1_exp_pt1LoopBegin(Phase1_exp_pt1LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    Phase1_exp_pt1 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: phase1_conditions,
      seed: undefined, name: 'Phase1_exp_pt1'
    });
    psychoJS.experiment.addLoop(Phase1_exp_pt1); // add the loop to the experiment
    currentLoop = Phase1_exp_pt1;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    Phase1_exp_pt1.forEach(function() {
      snapshot = Phase1_exp_pt1.getSnapshot();
    
      Phase1_exp_pt1LoopScheduler.add(importConditions(snapshot));
      Phase1_exp_pt1LoopScheduler.add(fix_crossRoutineBegin(snapshot));
      Phase1_exp_pt1LoopScheduler.add(fix_crossRoutineEachFrame());
      Phase1_exp_pt1LoopScheduler.add(fix_crossRoutineEnd(snapshot));
      Phase1_exp_pt1LoopScheduler.add(passiveExposureRoutineRoutineBegin(snapshot));
      Phase1_exp_pt1LoopScheduler.add(passiveExposureRoutineRoutineEachFrame());
      Phase1_exp_pt1LoopScheduler.add(passiveExposureRoutineRoutineEnd(snapshot));
      Phase1_exp_pt1LoopScheduler.add(chooseSentenceRoutine_AttentionRoutineBegin(snapshot));
      Phase1_exp_pt1LoopScheduler.add(chooseSentenceRoutine_AttentionRoutineEachFrame());
      Phase1_exp_pt1LoopScheduler.add(chooseSentenceRoutine_AttentionRoutineEnd(snapshot));
      Phase1_exp_pt1LoopScheduler.add(matchRoutine_EvaluationRoutineBegin(snapshot));
      Phase1_exp_pt1LoopScheduler.add(matchRoutine_EvaluationRoutineEachFrame());
      Phase1_exp_pt1LoopScheduler.add(matchRoutine_EvaluationRoutineEnd(snapshot));
      Phase1_exp_pt1LoopScheduler.add(feedback_exposureRoutineBegin(snapshot));
      Phase1_exp_pt1LoopScheduler.add(feedback_exposureRoutineEachFrame());
      Phase1_exp_pt1LoopScheduler.add(feedback_exposureRoutineEnd(snapshot));
      Phase1_exp_pt1LoopScheduler.add(Phase1_exp_pt1LoopEndIteration(Phase1_exp_pt1LoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function Phase1_exp_pt1LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(Phase1_exp_pt1);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function Phase1_exp_pt1LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var Phase2_exp_pt2;
function Phase2_exp_pt2LoopBegin(Phase2_exp_pt2LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    Phase2_exp_pt2 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: phase2_conditions,
      seed: undefined, name: 'Phase2_exp_pt2'
    });
    psychoJS.experiment.addLoop(Phase2_exp_pt2); // add the loop to the experiment
    currentLoop = Phase2_exp_pt2;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    Phase2_exp_pt2.forEach(function() {
      snapshot = Phase2_exp_pt2.getSnapshot();
    
      Phase2_exp_pt2LoopScheduler.add(importConditions(snapshot));
      Phase2_exp_pt2LoopScheduler.add(fix_crossRoutineBegin(snapshot));
      Phase2_exp_pt2LoopScheduler.add(fix_crossRoutineEachFrame());
      Phase2_exp_pt2LoopScheduler.add(fix_crossRoutineEnd(snapshot));
      Phase2_exp_pt2LoopScheduler.add(passiveExposureRoutine2RoutineBegin(snapshot));
      Phase2_exp_pt2LoopScheduler.add(passiveExposureRoutine2RoutineEachFrame());
      Phase2_exp_pt2LoopScheduler.add(passiveExposureRoutine2RoutineEnd(snapshot));
      Phase2_exp_pt2LoopScheduler.add(chooseSentenceRoutine_Attention2RoutineBegin(snapshot));
      Phase2_exp_pt2LoopScheduler.add(chooseSentenceRoutine_Attention2RoutineEachFrame());
      Phase2_exp_pt2LoopScheduler.add(chooseSentenceRoutine_Attention2RoutineEnd(snapshot));
      Phase2_exp_pt2LoopScheduler.add(matchRoutine_Evaluation2RoutineBegin(snapshot));
      Phase2_exp_pt2LoopScheduler.add(matchRoutine_Evaluation2RoutineEachFrame());
      Phase2_exp_pt2LoopScheduler.add(matchRoutine_Evaluation2RoutineEnd(snapshot));
      Phase2_exp_pt2LoopScheduler.add(feedback_exposureRoutineBegin(snapshot));
      Phase2_exp_pt2LoopScheduler.add(feedback_exposureRoutineEachFrame());
      Phase2_exp_pt2LoopScheduler.add(feedback_exposureRoutineEnd(snapshot));
      Phase2_exp_pt2LoopScheduler.add(Phase2_exp_pt2LoopEndIteration(Phase2_exp_pt2LoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function Phase2_exp_pt2LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(Phase2_exp_pt2);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function Phase2_exp_pt2LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var Phase3_test;
function Phase3_testLoopBegin(Phase3_testLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    Phase3_test = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: phase3_conditions,
      seed: undefined, name: 'Phase3_test'
    });
    psychoJS.experiment.addLoop(Phase3_test); // add the loop to the experiment
    currentLoop = Phase3_test;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    Phase3_test.forEach(function() {
      snapshot = Phase3_test.getSnapshot();
    
      Phase3_testLoopScheduler.add(importConditions(snapshot));
      Phase3_testLoopScheduler.add(p3_fix_crossRoutineBegin(snapshot));
      Phase3_testLoopScheduler.add(p3_fix_crossRoutineEachFrame());
      Phase3_testLoopScheduler.add(p3_fix_crossRoutineEnd(snapshot));
      Phase3_testLoopScheduler.add(matchRoutine_EvaluationTestRoutineBegin(snapshot));
      Phase3_testLoopScheduler.add(matchRoutine_EvaluationTestRoutineEachFrame());
      Phase3_testLoopScheduler.add(matchRoutine_EvaluationTestRoutineEnd(snapshot));
      Phase3_testLoopScheduler.add(sentenceBuildRoutine_TestRoutineBegin(snapshot));
      Phase3_testLoopScheduler.add(sentenceBuildRoutine_TestRoutineEachFrame());
      Phase3_testLoopScheduler.add(sentenceBuildRoutine_TestRoutineEnd(snapshot));
      Phase3_testLoopScheduler.add(Phase3_testLoopEndIteration(Phase3_testLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function Phase3_testLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(Phase3_test);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function Phase3_testLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var vocab_teachingMaxDurationReached;
var vocab_teachingMaxDuration;
var vocab_teachingComponents;
function vocab_teachingRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'vocab_teaching' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    vocab_teachingClock.reset();
    routineTimer.reset();
    vocab_teachingMaxDurationReached = false;
    // update component parameters for each repeat
    vocab_teaching_image.setImage((("vocab_" + Picture) + ".png"));
    vocab_teaching_word.setText(Word);
    // reset vocab_next_button to account for continued clicks & clear times on/off
    vocab_next_button.reset()
    psychoJS.experiment.addData('vocab_teaching.started', globalClock.getTime());
    vocab_teachingMaxDuration = null
    // keep track of which components have finished
    vocab_teachingComponents = [];
    vocab_teachingComponents.push(vocab_teaching_image);
    vocab_teachingComponents.push(vocab_teaching_word);
    vocab_teachingComponents.push(vocab_next_button);
    
    vocab_teachingComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function vocab_teachingRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'vocab_teaching' ---
    // get current time
    t = vocab_teachingClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *vocab_teaching_image* updates
    if (t >= 0.0 && vocab_teaching_image.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      vocab_teaching_image.tStart = t;  // (not accounting for frame time here)
      vocab_teaching_image.frameNStart = frameN;  // exact frame index
      
      vocab_teaching_image.setAutoDraw(true);
    }
    
    
    // if vocab_teaching_image is active this frame...
    if (vocab_teaching_image.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *vocab_teaching_word* updates
    if (t >= 0.0 && vocab_teaching_word.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      vocab_teaching_word.tStart = t;  // (not accounting for frame time here)
      vocab_teaching_word.frameNStart = frameN;  // exact frame index
      
      vocab_teaching_word.setAutoDraw(true);
    }
    
    
    // if vocab_teaching_word is active this frame...
    if (vocab_teaching_word.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *vocab_next_button* updates
    if (t >= 1 && vocab_next_button.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      vocab_next_button.tStart = t;  // (not accounting for frame time here)
      vocab_next_button.frameNStart = frameN;  // exact frame index
      
      vocab_next_button.setAutoDraw(true);
    }
    
    
    // if vocab_next_button is active this frame...
    if (vocab_next_button.status === PsychoJS.Status.STARTED) {
    }
    
    if (vocab_next_button.status === PsychoJS.Status.STARTED) {
      // check whether vocab_next_button has been pressed
      if (vocab_next_button.isClicked) {
        if (!vocab_next_button.wasClicked) {
          // store time of first click
          vocab_next_button.timesOn.push(vocab_next_button.clock.getTime());
          // store time clicked until
          vocab_next_button.timesOff.push(vocab_next_button.clock.getTime());
        } else {
          // update time clicked until;
          vocab_next_button.timesOff[vocab_next_button.timesOff.length - 1] = vocab_next_button.clock.getTime();
        }
        if (!vocab_next_button.wasClicked) {
          // end routine when vocab_next_button is clicked
          continueRoutine = false;
          
        }
        // if vocab_next_button is still clicked next frame, it is not a new click
        vocab_next_button.wasClicked = true;
      } else {
        // if vocab_next_button is clicked next frame, it is a new click
        vocab_next_button.wasClicked = false;
      }
    } else {
      // keep clock at 0 if vocab_next_button hasn't started / has finished
      vocab_next_button.clock.reset();
      // if vocab_next_button is clicked next frame, it is a new click
      vocab_next_button.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    vocab_teachingComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function vocab_teachingRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'vocab_teaching' ---
    vocab_teachingComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('vocab_teaching.stopped', globalClock.getTime());
    psychoJS.experiment.addData('vocab_next_button.numClicks', vocab_next_button.numClicks);
    psychoJS.experiment.addData('vocab_next_button.timesOn', vocab_next_button.timesOn);
    psychoJS.experiment.addData('vocab_next_button.timesOff', vocab_next_button.timesOff);
    // the Routine "vocab_teaching" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var vocab_quizMaxDurationReached;
var vocab_buttons;
var vocab_last_clicks;
var vocab_feedback;
var vocab_attempts;
var vocab_first_response;
var vocab_first_correct;
var vocab_first_rt;
var vocab_final_response;
var vocab_correct_rt;
var vocab_finish_time;
var vocab_quizMaxDuration;
var vocab_quizComponents;
function vocab_quizRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'vocab_quiz' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    vocab_quizClock.reset();
    routineTimer.reset();
    vocab_quizMaxDurationReached = false;
    // update component parameters for each repeat
    vocab_quiz_image.setImage((("vocab_" + Picture) + ".png"));
    // reset quiz_spickle to account for continued clicks & clear times on/off
    quiz_spickle.reset()
    // reset quiz_smoodle to account for continued clicks & clear times on/off
    quiz_smoodle.reset()
    // reset quiz_purpun to account for continued clicks & clear times on/off
    quiz_purpun.reset()
    // reset quiz_oran to account for continued clicks & clear times on/off
    quiz_oran.reset()
    // Run 'Begin Routine' code from vocab_quiz_logic
    vocab_buttons = [
        [quiz_spickle, "spickle"],
        [quiz_smoodle, "smoodle"],
        [quiz_purpun, "purpun"],
        [quiz_oran, "oran"]
    ];
    
    vocab_last_clicks = [];
    
    for (var i = 0; i < vocab_buttons.length; i++) {
        vocab_last_clicks.push(vocab_buttons[i][0].numClicks);
    }
    
    vocab_feedback = "";
    vocab_attempts = 0;
    
    vocab_first_response = "";
    vocab_first_correct = false;
    vocab_first_rt = null;
    
    vocab_final_response = "";
    vocab_correct_rt = null;
    
    vocab_finish_time = null;
    psychoJS.experiment.addData('vocab_quiz.started', globalClock.getTime());
    vocab_quizMaxDuration = null
    // keep track of which components have finished
    vocab_quizComponents = [];
    vocab_quizComponents.push(vocab_quiz_image);
    vocab_quizComponents.push(vocab_quiz_prompt);
    vocab_quizComponents.push(quiz_spickle);
    vocab_quizComponents.push(quiz_smoodle);
    vocab_quizComponents.push(quiz_purpun);
    vocab_quizComponents.push(quiz_oran);
    vocab_quizComponents.push(vocab_quiz_feedback);
    
    vocab_quizComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function vocab_quizRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'vocab_quiz' ---
    // get current time
    t = vocab_quizClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *vocab_quiz_image* updates
    if (t >= 0.0 && vocab_quiz_image.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      vocab_quiz_image.tStart = t;  // (not accounting for frame time here)
      vocab_quiz_image.frameNStart = frameN;  // exact frame index
      
      vocab_quiz_image.setAutoDraw(true);
    }
    
    
    // if vocab_quiz_image is active this frame...
    if (vocab_quiz_image.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *vocab_quiz_prompt* updates
    if (t >= 0.0 && vocab_quiz_prompt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      vocab_quiz_prompt.tStart = t;  // (not accounting for frame time here)
      vocab_quiz_prompt.frameNStart = frameN;  // exact frame index
      
      vocab_quiz_prompt.setAutoDraw(true);
    }
    
    
    // if vocab_quiz_prompt is active this frame...
    if (vocab_quiz_prompt.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *quiz_spickle* updates
    if (t >= 0 && quiz_spickle.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      quiz_spickle.tStart = t;  // (not accounting for frame time here)
      quiz_spickle.frameNStart = frameN;  // exact frame index
      
      quiz_spickle.setAutoDraw(true);
    }
    
    
    // if quiz_spickle is active this frame...
    if (quiz_spickle.status === PsychoJS.Status.STARTED) {
    }
    
    if (quiz_spickle.status === PsychoJS.Status.STARTED) {
      // check whether quiz_spickle has been pressed
      if (quiz_spickle.isClicked) {
        if (!quiz_spickle.wasClicked) {
          // store time of first click
          quiz_spickle.timesOn.push(quiz_spickle.clock.getTime());
          // store time clicked until
          quiz_spickle.timesOff.push(quiz_spickle.clock.getTime());
        } else {
          // update time clicked until;
          quiz_spickle.timesOff[quiz_spickle.timesOff.length - 1] = quiz_spickle.clock.getTime();
        }
        if (!quiz_spickle.wasClicked) {
          
        }
        // if quiz_spickle is still clicked next frame, it is not a new click
        quiz_spickle.wasClicked = true;
      } else {
        // if quiz_spickle is clicked next frame, it is a new click
        quiz_spickle.wasClicked = false;
      }
    } else {
      // keep clock at 0 if quiz_spickle hasn't started / has finished
      quiz_spickle.clock.reset();
      // if quiz_spickle is clicked next frame, it is a new click
      quiz_spickle.wasClicked = false;
    }
    
    // *quiz_smoodle* updates
    if (t >= 0 && quiz_smoodle.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      quiz_smoodle.tStart = t;  // (not accounting for frame time here)
      quiz_smoodle.frameNStart = frameN;  // exact frame index
      
      quiz_smoodle.setAutoDraw(true);
    }
    
    
    // if quiz_smoodle is active this frame...
    if (quiz_smoodle.status === PsychoJS.Status.STARTED) {
    }
    
    if (quiz_smoodle.status === PsychoJS.Status.STARTED) {
      // check whether quiz_smoodle has been pressed
      if (quiz_smoodle.isClicked) {
        if (!quiz_smoodle.wasClicked) {
          // store time of first click
          quiz_smoodle.timesOn.push(quiz_smoodle.clock.getTime());
          // store time clicked until
          quiz_smoodle.timesOff.push(quiz_smoodle.clock.getTime());
        } else {
          // update time clicked until;
          quiz_smoodle.timesOff[quiz_smoodle.timesOff.length - 1] = quiz_smoodle.clock.getTime();
        }
        if (!quiz_smoodle.wasClicked) {
          
        }
        // if quiz_smoodle is still clicked next frame, it is not a new click
        quiz_smoodle.wasClicked = true;
      } else {
        // if quiz_smoodle is clicked next frame, it is a new click
        quiz_smoodle.wasClicked = false;
      }
    } else {
      // keep clock at 0 if quiz_smoodle hasn't started / has finished
      quiz_smoodle.clock.reset();
      // if quiz_smoodle is clicked next frame, it is a new click
      quiz_smoodle.wasClicked = false;
    }
    
    // *quiz_purpun* updates
    if (t >= 0 && quiz_purpun.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      quiz_purpun.tStart = t;  // (not accounting for frame time here)
      quiz_purpun.frameNStart = frameN;  // exact frame index
      
      quiz_purpun.setAutoDraw(true);
    }
    
    
    // if quiz_purpun is active this frame...
    if (quiz_purpun.status === PsychoJS.Status.STARTED) {
    }
    
    if (quiz_purpun.status === PsychoJS.Status.STARTED) {
      // check whether quiz_purpun has been pressed
      if (quiz_purpun.isClicked) {
        if (!quiz_purpun.wasClicked) {
          // store time of first click
          quiz_purpun.timesOn.push(quiz_purpun.clock.getTime());
          // store time clicked until
          quiz_purpun.timesOff.push(quiz_purpun.clock.getTime());
        } else {
          // update time clicked until;
          quiz_purpun.timesOff[quiz_purpun.timesOff.length - 1] = quiz_purpun.clock.getTime();
        }
        if (!quiz_purpun.wasClicked) {
          
        }
        // if quiz_purpun is still clicked next frame, it is not a new click
        quiz_purpun.wasClicked = true;
      } else {
        // if quiz_purpun is clicked next frame, it is a new click
        quiz_purpun.wasClicked = false;
      }
    } else {
      // keep clock at 0 if quiz_purpun hasn't started / has finished
      quiz_purpun.clock.reset();
      // if quiz_purpun is clicked next frame, it is a new click
      quiz_purpun.wasClicked = false;
    }
    
    // *quiz_oran* updates
    if (t >= 0 && quiz_oran.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      quiz_oran.tStart = t;  // (not accounting for frame time here)
      quiz_oran.frameNStart = frameN;  // exact frame index
      
      quiz_oran.setAutoDraw(true);
    }
    
    
    // if quiz_oran is active this frame...
    if (quiz_oran.status === PsychoJS.Status.STARTED) {
    }
    
    if (quiz_oran.status === PsychoJS.Status.STARTED) {
      // check whether quiz_oran has been pressed
      if (quiz_oran.isClicked) {
        if (!quiz_oran.wasClicked) {
          // store time of first click
          quiz_oran.timesOn.push(quiz_oran.clock.getTime());
          // store time clicked until
          quiz_oran.timesOff.push(quiz_oran.clock.getTime());
        } else {
          // update time clicked until;
          quiz_oran.timesOff[quiz_oran.timesOff.length - 1] = quiz_oran.clock.getTime();
        }
        if (!quiz_oran.wasClicked) {
          
        }
        // if quiz_oran is still clicked next frame, it is not a new click
        quiz_oran.wasClicked = true;
      } else {
        // if quiz_oran is clicked next frame, it is a new click
        quiz_oran.wasClicked = false;
      }
    } else {
      // keep clock at 0 if quiz_oran hasn't started / has finished
      quiz_oran.clock.reset();
      // if quiz_oran is clicked next frame, it is a new click
      quiz_oran.wasClicked = false;
    }
    
    // *vocab_quiz_feedback* updates
    if (t >= 0.0 && vocab_quiz_feedback.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      vocab_quiz_feedback.setText(vocab_feedback, false);
      // keep track of start time/frame for later
      vocab_quiz_feedback.tStart = t;  // (not accounting for frame time here)
      vocab_quiz_feedback.frameNStart = frameN;  // exact frame index
      
      vocab_quiz_feedback.setAutoDraw(true);
    }
    
    
    // if vocab_quiz_feedback is active this frame...
    if (vocab_quiz_feedback.status === PsychoJS.Status.STARTED) {
      // update params
      vocab_quiz_feedback.setText(vocab_feedback, false);
    }
    
    // Run 'Each Frame' code from vocab_quiz_logic
    // Detect a new click while the participant is still answering.
    if (vocab_finish_time === null) {
    
        for (var i = 0; i < vocab_buttons.length; i++) {
    
            var button = vocab_buttons[i][0];
            var response_word = vocab_buttons[i][1];
    
            if (button.numClicks > vocab_last_clicks[i]) {
    
                vocab_last_clicks[i] = button.numClicks;
                vocab_attempts += 1;
                vocab_final_response = response_word;
    
                // Preserve the participant's first response.
                if (vocab_attempts === 1) {
                    vocab_first_response = response_word;
                    vocab_first_correct = (response_word === Word);
                    vocab_first_rt = t;
                }
    
                if (response_word === Word) {
                    vocab_feedback = "Correct!";
                    vocab_correct_rt = t;
    
                    // Keep feedback visible briefly before continuing.
                    vocab_finish_time = t + 0.6;
    
                } else if (vocab_attempts >= 3) {
                    vocab_feedback =
                        "The correct word is " + Word +
                        ". Click it to continue.";
    
                } else {
                    vocab_feedback = "Not quite, try again.";
                }
    
                break;
            }
        }
    
    // End after briefly showing correct feedback.
    } else if (t >= vocab_finish_time) {
        continueRoutine = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    vocab_quizComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function vocab_quizRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'vocab_quiz' ---
    vocab_quizComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('vocab_quiz.stopped', globalClock.getTime());
    psychoJS.experiment.addData('quiz_spickle.numClicks', quiz_spickle.numClicks);
    psychoJS.experiment.addData('quiz_spickle.timesOn', quiz_spickle.timesOn);
    psychoJS.experiment.addData('quiz_spickle.timesOff', quiz_spickle.timesOff);
    psychoJS.experiment.addData('quiz_smoodle.numClicks', quiz_smoodle.numClicks);
    psychoJS.experiment.addData('quiz_smoodle.timesOn', quiz_smoodle.timesOn);
    psychoJS.experiment.addData('quiz_smoodle.timesOff', quiz_smoodle.timesOff);
    psychoJS.experiment.addData('quiz_purpun.numClicks', quiz_purpun.numClicks);
    psychoJS.experiment.addData('quiz_purpun.timesOn', quiz_purpun.timesOn);
    psychoJS.experiment.addData('quiz_purpun.timesOff', quiz_purpun.timesOff);
    psychoJS.experiment.addData('quiz_oran.numClicks', quiz_oran.numClicks);
    psychoJS.experiment.addData('quiz_oran.timesOn', quiz_oran.timesOn);
    psychoJS.experiment.addData('quiz_oran.timesOff', quiz_oran.timesOff);
    // Run 'End Routine' code from vocab_quiz_logic
    psychoJS.experiment.addData(
        "vocab_target",
        Word
    );
    psychoJS.experiment.addData(
        "vocab_picture",
        Picture
    );
    
    psychoJS.experiment.addData(
        "vocab_first_response",
        vocab_first_response
    );
    psychoJS.experiment.addData(
        "vocab_first_correct",
        vocab_first_correct
    );
    psychoJS.experiment.addData(
        "vocab_first_rt",
        vocab_first_rt
    );
    
    psychoJS.experiment.addData(
        "vocab_attempts",
        vocab_attempts
    );
    psychoJS.experiment.addData(
        "vocab_errors",
        vocab_attempts - 1
    );
    psychoJS.experiment.addData(
        "vocab_final_response",
        vocab_final_response
    );
    psychoJS.experiment.addData(
        "vocab_correct_rt",
        vocab_correct_rt
    );
    // the Routine "vocab_quiz" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instructions_exposureMaxDurationReached;
var instructions_exposureMaxDuration;
var instructions_exposureComponents;
function instructions_exposureRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instructions_exposure' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instructions_exposureClock.reset();
    routineTimer.reset();
    instructions_exposureMaxDurationReached = false;
    // update component parameters for each repeat
    // reset start_exposure_p1 to account for continued clicks & clear times on/off
    start_exposure_p1.reset()
    psychoJS.experiment.addData('instructions_exposure.started', globalClock.getTime());
    instructions_exposureMaxDuration = null
    // keep track of which components have finished
    instructions_exposureComponents = [];
    instructions_exposureComponents.push(instructions_text_p1);
    instructions_exposureComponents.push(start_exposure_p1);
    
    instructions_exposureComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function instructions_exposureRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instructions_exposure' ---
    // get current time
    t = instructions_exposureClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *instructions_text_p1* updates
    if (t >= 0.0 && instructions_text_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instructions_text_p1.tStart = t;  // (not accounting for frame time here)
      instructions_text_p1.frameNStart = frameN;  // exact frame index
      
      instructions_text_p1.setAutoDraw(true);
    }
    
    
    // if instructions_text_p1 is active this frame...
    if (instructions_text_p1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *start_exposure_p1* updates
    if (t >= 3 && start_exposure_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      start_exposure_p1.tStart = t;  // (not accounting for frame time here)
      start_exposure_p1.frameNStart = frameN;  // exact frame index
      
      start_exposure_p1.setAutoDraw(true);
    }
    
    
    // if start_exposure_p1 is active this frame...
    if (start_exposure_p1.status === PsychoJS.Status.STARTED) {
    }
    
    if (start_exposure_p1.status === PsychoJS.Status.STARTED) {
      // check whether start_exposure_p1 has been pressed
      if (start_exposure_p1.isClicked) {
        if (!start_exposure_p1.wasClicked) {
          // store time of first click
          start_exposure_p1.timesOn.push(start_exposure_p1.clock.getTime());
          // store time clicked until
          start_exposure_p1.timesOff.push(start_exposure_p1.clock.getTime());
        } else {
          // update time clicked until;
          start_exposure_p1.timesOff[start_exposure_p1.timesOff.length - 1] = start_exposure_p1.clock.getTime();
        }
        if (!start_exposure_p1.wasClicked) {
          // end routine when start_exposure_p1 is clicked
          continueRoutine = false;
          
        }
        // if start_exposure_p1 is still clicked next frame, it is not a new click
        start_exposure_p1.wasClicked = true;
      } else {
        // if start_exposure_p1 is clicked next frame, it is a new click
        start_exposure_p1.wasClicked = false;
      }
    } else {
      // keep clock at 0 if start_exposure_p1 hasn't started / has finished
      start_exposure_p1.clock.reset();
      // if start_exposure_p1 is clicked next frame, it is a new click
      start_exposure_p1.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    instructions_exposureComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instructions_exposureRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instructions_exposure' ---
    instructions_exposureComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('instructions_exposure.stopped', globalClock.getTime());
    psychoJS.experiment.addData('start_exposure_p1.numClicks', start_exposure_p1.numClicks);
    psychoJS.experiment.addData('start_exposure_p1.timesOn', start_exposure_p1.timesOn);
    psychoJS.experiment.addData('start_exposure_p1.timesOff', start_exposure_p1.timesOff);
    // the Routine "instructions_exposure" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var fix_crossMaxDurationReached;
var fix_crossMaxDuration;
var fix_crossComponents;
function fix_crossRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'fix_cross' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    fix_crossClock.reset(routineTimer.getTime());
    routineTimer.add(1.000000);
    fix_crossMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from reset_participant_response
    participant_response = "";
    psychoJS.experiment.addData('fix_cross.started', globalClock.getTime());
    fix_crossMaxDuration = null
    // keep track of which components have finished
    fix_crossComponents = [];
    fix_crossComponents.push(fixation);
    
    fix_crossComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function fix_crossRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'fix_cross' ---
    // get current time
    t = fix_crossClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fixation* updates
    if (t >= 0.0 && fixation.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fixation.tStart = t;  // (not accounting for frame time here)
      fixation.frameNStart = frameN;  // exact frame index
      
      fixation.setAutoDraw(true);
    }
    
    
    // if fixation is active this frame...
    if (fixation.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (fixation.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      fixation.tStop = t;  // not accounting for scr refresh
      fixation.frameNStop = frameN;  // exact frame index
      // update status
      fixation.status = PsychoJS.Status.FINISHED;
      fixation.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    fix_crossComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function fix_crossRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'fix_cross' ---
    fix_crossComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('fix_cross.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (fix_crossMaxDurationReached) {
        fix_crossClock.add(fix_crossMaxDuration);
    } else {
        fix_crossClock.add(1.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var passiveExposureRoutineMaxDurationReached;
var passiveExposureRoutineMaxDuration;
var passiveExposureRoutineComponents;
function passiveExposureRoutineRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'passiveExposureRoutine' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    passiveExposureRoutineClock.reset();
    routineTimer.reset();
    passiveExposureRoutineMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from route_passive_p1
    if ((trial_type !== "exposure")) {
        continueRoutine = false;
    }
    
    mp4_passive_p1.setMovie(filename);
    sentence_passive_p1.setText(target_sentence);
    // reset continue_passive_p1 to account for continued clicks & clear times on/off
    continue_passive_p1.reset()
    psychoJS.experiment.addData('passiveExposureRoutine.started', globalClock.getTime());
    passiveExposureRoutineMaxDuration = null
    // keep track of which components have finished
    passiveExposureRoutineComponents = [];
    passiveExposureRoutineComponents.push(mp4_passive_p1);
    passiveExposureRoutineComponents.push(sentence_passive_p1);
    passiveExposureRoutineComponents.push(continue_passive_p1);
    
    passiveExposureRoutineComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function passiveExposureRoutineRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'passiveExposureRoutine' ---
    // get current time
    t = passiveExposureRoutineClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from route_passive_p1
    if (trial_type !== "exposure") {
        continueRoutine = false;
    }
    
    // *mp4_passive_p1* updates
    if (((trial_type == 'exposure')) && mp4_passive_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mp4_passive_p1.tStart = t;  // (not accounting for frame time here)
      mp4_passive_p1.frameNStart = frameN;  // exact frame index
      
      mp4_passive_p1.setAutoDraw(true);
      mp4_passive_p1.play();
    }
    
    
    // *sentence_passive_p1* updates
    if (t >= 0.0 && sentence_passive_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sentence_passive_p1.tStart = t;  // (not accounting for frame time here)
      sentence_passive_p1.frameNStart = frameN;  // exact frame index
      
      sentence_passive_p1.setAutoDraw(true);
    }
    
    
    // if sentence_passive_p1 is active this frame...
    if (sentence_passive_p1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continue_passive_p1* updates
    if (t >= 1 && continue_passive_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continue_passive_p1.tStart = t;  // (not accounting for frame time here)
      continue_passive_p1.frameNStart = frameN;  // exact frame index
      
      continue_passive_p1.setAutoDraw(true);
    }
    
    
    // if continue_passive_p1 is active this frame...
    if (continue_passive_p1.status === PsychoJS.Status.STARTED) {
    }
    
    if (continue_passive_p1.status === PsychoJS.Status.STARTED) {
      // check whether continue_passive_p1 has been pressed
      if (continue_passive_p1.isClicked) {
        if (!continue_passive_p1.wasClicked) {
          // store time of first click
          continue_passive_p1.timesOn.push(continue_passive_p1.clock.getTime());
          // store time clicked until
          continue_passive_p1.timesOff.push(continue_passive_p1.clock.getTime());
        } else {
          // update time clicked until;
          continue_passive_p1.timesOff[continue_passive_p1.timesOff.length - 1] = continue_passive_p1.clock.getTime();
        }
        if (!continue_passive_p1.wasClicked) {
          // end routine when continue_passive_p1 is clicked
          continueRoutine = false;
          
        }
        // if continue_passive_p1 is still clicked next frame, it is not a new click
        continue_passive_p1.wasClicked = true;
      } else {
        // if continue_passive_p1 is clicked next frame, it is a new click
        continue_passive_p1.wasClicked = false;
      }
    } else {
      // keep clock at 0 if continue_passive_p1 hasn't started / has finished
      continue_passive_p1.clock.reset();
      // if continue_passive_p1 is clicked next frame, it is a new click
      continue_passive_p1.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    passiveExposureRoutineComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function passiveExposureRoutineRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'passiveExposureRoutine' ---
    passiveExposureRoutineComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('passiveExposureRoutine.stopped', globalClock.getTime());
    mp4_passive_p1.stop();  // ensure movie has stopped at end of Routine
    psychoJS.experiment.addData('continue_passive_p1.numClicks', continue_passive_p1.numClicks);
    psychoJS.experiment.addData('continue_passive_p1.timesOn', continue_passive_p1.timesOn);
    psychoJS.experiment.addData('continue_passive_p1.timesOff', continue_passive_p1.timesOff);
    // the Routine "passiveExposureRoutine" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var chooseSentenceRoutine_AttentionMaxDurationReached;
var chooseSentenceRoutine_AttentionMaxDuration;
var chooseSentenceRoutine_AttentionComponents;
function chooseSentenceRoutine_AttentionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'chooseSentenceRoutine_Attention' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    chooseSentenceRoutine_AttentionClock.reset();
    routineTimer.reset();
    chooseSentenceRoutine_AttentionMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from route_choose_p1
    if ((trial_type !== "choose")) {
        continueRoutine = false;
    }
    
    mp4_choose_p1.setMovie(filename);
    choose_left_p1.setText(left_sentence);
    // reset choose_left_p1 to account for continued clicks & clear times on/off
    choose_left_p1.reset()
    choose_right_p1.setText(right_sentence);
    // reset choose_right_p1 to account for continued clicks & clear times on/off
    choose_right_p1.reset()
    // Run 'Begin Routine' code from restore_choose_labels_p1
    choose_left_p1.setText(left_sentence);
    choose_right_p1.setText(right_sentence);
    psychoJS.experiment.addData('chooseSentenceRoutine_Attention.started', globalClock.getTime());
    chooseSentenceRoutine_AttentionMaxDuration = null
    // keep track of which components have finished
    chooseSentenceRoutine_AttentionComponents = [];
    chooseSentenceRoutine_AttentionComponents.push(mp4_choose_p1);
    chooseSentenceRoutine_AttentionComponents.push(choose_prompt_p1);
    chooseSentenceRoutine_AttentionComponents.push(choose_left_p1);
    chooseSentenceRoutine_AttentionComponents.push(choose_right_p1);
    
    chooseSentenceRoutine_AttentionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function chooseSentenceRoutine_AttentionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'chooseSentenceRoutine_Attention' ---
    // get current time
    t = chooseSentenceRoutine_AttentionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from route_choose_p1
    if ((trial_type !== "choose")) {
        continueRoutine = false;
    }
    
    
    // *mp4_choose_p1* updates
    if (((trial_type == 'choose')) && mp4_choose_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mp4_choose_p1.tStart = t;  // (not accounting for frame time here)
      mp4_choose_p1.frameNStart = frameN;  // exact frame index
      
      mp4_choose_p1.setAutoDraw(true);
      mp4_choose_p1.play();
    }
    
    
    // *choose_prompt_p1* updates
    if (t >= 0.0 && choose_prompt_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choose_prompt_p1.tStart = t;  // (not accounting for frame time here)
      choose_prompt_p1.frameNStart = frameN;  // exact frame index
      
      choose_prompt_p1.setAutoDraw(true);
    }
    
    
    // if choose_prompt_p1 is active this frame...
    if (choose_prompt_p1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choose_left_p1* updates
    if (t >= 0 && choose_left_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choose_left_p1.tStart = t;  // (not accounting for frame time here)
      choose_left_p1.frameNStart = frameN;  // exact frame index
      
      choose_left_p1.setAutoDraw(true);
    }
    
    
    // if choose_left_p1 is active this frame...
    if (choose_left_p1.status === PsychoJS.Status.STARTED) {
    }
    
    if (choose_left_p1.status === PsychoJS.Status.STARTED) {
      // check whether choose_left_p1 has been pressed
      if (choose_left_p1.isClicked) {
        if (!choose_left_p1.wasClicked) {
          // store time of first click
          choose_left_p1.timesOn.push(choose_left_p1.clock.getTime());
          // store time clicked until
          choose_left_p1.timesOff.push(choose_left_p1.clock.getTime());
        } else {
          // update time clicked until;
          choose_left_p1.timesOff[choose_left_p1.timesOff.length - 1] = choose_left_p1.clock.getTime();
        }
        if (!choose_left_p1.wasClicked) {
          // end routine when choose_left_p1 is clicked
          continueRoutine = false;
          participant_response = "left";
        }
        // if choose_left_p1 is still clicked next frame, it is not a new click
        choose_left_p1.wasClicked = true;
      } else {
        // if choose_left_p1 is clicked next frame, it is a new click
        choose_left_p1.wasClicked = false;
      }
    } else {
      // keep clock at 0 if choose_left_p1 hasn't started / has finished
      choose_left_p1.clock.reset();
      // if choose_left_p1 is clicked next frame, it is a new click
      choose_left_p1.wasClicked = false;
    }
    
    // *choose_right_p1* updates
    if (t >= 0 && choose_right_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choose_right_p1.tStart = t;  // (not accounting for frame time here)
      choose_right_p1.frameNStart = frameN;  // exact frame index
      
      choose_right_p1.setAutoDraw(true);
    }
    
    
    // if choose_right_p1 is active this frame...
    if (choose_right_p1.status === PsychoJS.Status.STARTED) {
    }
    
    if (choose_right_p1.status === PsychoJS.Status.STARTED) {
      // check whether choose_right_p1 has been pressed
      if (choose_right_p1.isClicked) {
        if (!choose_right_p1.wasClicked) {
          // store time of first click
          choose_right_p1.timesOn.push(choose_right_p1.clock.getTime());
          // store time clicked until
          choose_right_p1.timesOff.push(choose_right_p1.clock.getTime());
        } else {
          // update time clicked until;
          choose_right_p1.timesOff[choose_right_p1.timesOff.length - 1] = choose_right_p1.clock.getTime();
        }
        if (!choose_right_p1.wasClicked) {
          // end routine when choose_right_p1 is clicked
          continueRoutine = false;
          participant_response = "right";
        }
        // if choose_right_p1 is still clicked next frame, it is not a new click
        choose_right_p1.wasClicked = true;
      } else {
        // if choose_right_p1 is clicked next frame, it is a new click
        choose_right_p1.wasClicked = false;
      }
    } else {
      // keep clock at 0 if choose_right_p1 hasn't started / has finished
      choose_right_p1.clock.reset();
      // if choose_right_p1 is clicked next frame, it is a new click
      choose_right_p1.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    chooseSentenceRoutine_AttentionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function chooseSentenceRoutine_AttentionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'chooseSentenceRoutine_Attention' ---
    chooseSentenceRoutine_AttentionComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('chooseSentenceRoutine_Attention.stopped', globalClock.getTime());
    mp4_choose_p1.stop();  // ensure movie has stopped at end of Routine
    psychoJS.experiment.addData('choose_left_p1.numClicks', choose_left_p1.numClicks);
    psychoJS.experiment.addData('choose_left_p1.timesOn', choose_left_p1.timesOn);
    psychoJS.experiment.addData('choose_left_p1.timesOff', choose_left_p1.timesOff);
    psychoJS.experiment.addData('choose_right_p1.numClicks', choose_right_p1.numClicks);
    psychoJS.experiment.addData('choose_right_p1.timesOn', choose_right_p1.timesOn);
    psychoJS.experiment.addData('choose_right_p1.timesOff', choose_right_p1.timesOff);
    // the Routine "chooseSentenceRoutine_Attention" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var matchRoutine_EvaluationMaxDurationReached;
var matchRoutine_EvaluationMaxDuration;
var matchRoutine_EvaluationComponents;
function matchRoutine_EvaluationRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'matchRoutine_Evaluation' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    matchRoutine_EvaluationClock.reset();
    routineTimer.reset();
    matchRoutine_EvaluationMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from route_match_p1
    if ((trial_type !== "match")) {
        continueRoutine = false;
    }
    
    mp4_match_p1.setMovie(filename);
    sentence_match_p1.setText(presented_sentence);
    // reset match_yes_p1 to account for continued clicks & clear times on/off
    match_yes_p1.reset()
    // reset match_no_p1 to account for continued clicks & clear times on/off
    match_no_p1.reset()
    psychoJS.experiment.addData('matchRoutine_Evaluation.started', globalClock.getTime());
    matchRoutine_EvaluationMaxDuration = null
    // keep track of which components have finished
    matchRoutine_EvaluationComponents = [];
    matchRoutine_EvaluationComponents.push(mp4_match_p1);
    matchRoutine_EvaluationComponents.push(match_prompt_p1);
    matchRoutine_EvaluationComponents.push(sentence_match_p1);
    matchRoutine_EvaluationComponents.push(match_yes_p1);
    matchRoutine_EvaluationComponents.push(match_no_p1);
    
    matchRoutine_EvaluationComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function matchRoutine_EvaluationRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'matchRoutine_Evaluation' ---
    // get current time
    t = matchRoutine_EvaluationClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from route_match_p1
    if (trial_type !== "match") {
        continueRoutine = false;
    }
    
    // *mp4_match_p1* updates
    if (((trial_type == 'match')) && mp4_match_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mp4_match_p1.tStart = t;  // (not accounting for frame time here)
      mp4_match_p1.frameNStart = frameN;  // exact frame index
      
      mp4_match_p1.setAutoDraw(true);
      mp4_match_p1.play();
    }
    
    
    // *match_prompt_p1* updates
    if (t >= 0.0 && match_prompt_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      match_prompt_p1.tStart = t;  // (not accounting for frame time here)
      match_prompt_p1.frameNStart = frameN;  // exact frame index
      
      match_prompt_p1.setAutoDraw(true);
    }
    
    
    // if match_prompt_p1 is active this frame...
    if (match_prompt_p1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *sentence_match_p1* updates
    if (t >= 0.0 && sentence_match_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sentence_match_p1.tStart = t;  // (not accounting for frame time here)
      sentence_match_p1.frameNStart = frameN;  // exact frame index
      
      sentence_match_p1.setAutoDraw(true);
    }
    
    
    // if sentence_match_p1 is active this frame...
    if (sentence_match_p1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *match_yes_p1* updates
    if (t >= 0 && match_yes_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      match_yes_p1.tStart = t;  // (not accounting for frame time here)
      match_yes_p1.frameNStart = frameN;  // exact frame index
      
      match_yes_p1.setAutoDraw(true);
    }
    
    
    // if match_yes_p1 is active this frame...
    if (match_yes_p1.status === PsychoJS.Status.STARTED) {
    }
    
    if (match_yes_p1.status === PsychoJS.Status.STARTED) {
      // check whether match_yes_p1 has been pressed
      if (match_yes_p1.isClicked) {
        if (!match_yes_p1.wasClicked) {
          // store time of first click
          match_yes_p1.timesOn.push(match_yes_p1.clock.getTime());
          // store time clicked until
          match_yes_p1.timesOff.push(match_yes_p1.clock.getTime());
        } else {
          // update time clicked until;
          match_yes_p1.timesOff[match_yes_p1.timesOff.length - 1] = match_yes_p1.clock.getTime();
        }
        if (!match_yes_p1.wasClicked) {
          // end routine when match_yes_p1 is clicked
          continueRoutine = false;
          participant_response = "yes";
        }
        // if match_yes_p1 is still clicked next frame, it is not a new click
        match_yes_p1.wasClicked = true;
      } else {
        // if match_yes_p1 is clicked next frame, it is a new click
        match_yes_p1.wasClicked = false;
      }
    } else {
      // keep clock at 0 if match_yes_p1 hasn't started / has finished
      match_yes_p1.clock.reset();
      // if match_yes_p1 is clicked next frame, it is a new click
      match_yes_p1.wasClicked = false;
    }
    
    // *match_no_p1* updates
    if (t >= 0 && match_no_p1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      match_no_p1.tStart = t;  // (not accounting for frame time here)
      match_no_p1.frameNStart = frameN;  // exact frame index
      
      match_no_p1.setAutoDraw(true);
    }
    
    
    // if match_no_p1 is active this frame...
    if (match_no_p1.status === PsychoJS.Status.STARTED) {
    }
    
    if (match_no_p1.status === PsychoJS.Status.STARTED) {
      // check whether match_no_p1 has been pressed
      if (match_no_p1.isClicked) {
        if (!match_no_p1.wasClicked) {
          // store time of first click
          match_no_p1.timesOn.push(match_no_p1.clock.getTime());
          // store time clicked until
          match_no_p1.timesOff.push(match_no_p1.clock.getTime());
        } else {
          // update time clicked until;
          match_no_p1.timesOff[match_no_p1.timesOff.length - 1] = match_no_p1.clock.getTime();
        }
        if (!match_no_p1.wasClicked) {
          // end routine when match_no_p1 is clicked
          continueRoutine = false;
          participant_response = "no";
        }
        // if match_no_p1 is still clicked next frame, it is not a new click
        match_no_p1.wasClicked = true;
      } else {
        // if match_no_p1 is clicked next frame, it is a new click
        match_no_p1.wasClicked = false;
      }
    } else {
      // keep clock at 0 if match_no_p1 hasn't started / has finished
      match_no_p1.clock.reset();
      // if match_no_p1 is clicked next frame, it is a new click
      match_no_p1.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    matchRoutine_EvaluationComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function matchRoutine_EvaluationRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'matchRoutine_Evaluation' ---
    matchRoutine_EvaluationComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('matchRoutine_Evaluation.stopped', globalClock.getTime());
    mp4_match_p1.stop();  // ensure movie has stopped at end of Routine
    psychoJS.experiment.addData('match_yes_p1.numClicks', match_yes_p1.numClicks);
    psychoJS.experiment.addData('match_yes_p1.timesOn', match_yes_p1.timesOn);
    psychoJS.experiment.addData('match_yes_p1.timesOff', match_yes_p1.timesOff);
    psychoJS.experiment.addData('match_no_p1.numClicks', match_no_p1.numClicks);
    psychoJS.experiment.addData('match_no_p1.timesOn', match_no_p1.timesOn);
    psychoJS.experiment.addData('match_no_p1.timesOff', match_no_p1.timesOff);
    // the Routine "matchRoutine_Evaluation" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var feedback_exposureMaxDurationReached;
var feedback_exposureMaxDuration;
var feedback_exposureComponents;
function feedback_exposureRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'feedback_exposure' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    feedback_exposureClock.reset(routineTimer.getTime());
    routineTimer.add(0.750000);
    feedback_exposureMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from make_feedback
    feedback_text = "";
    feedback_colour = "#FFFFFF";
    response_is_correct = false;
    
    if (trial_type === "exposure") {
        continueRoutine = false;
    } else {
        response_is_correct = (
            String(participant_response).trim().toLowerCase()
            ===
            String(correct_response).trim().toLowerCase()
        );
    
        if (response_is_correct) {
            feedback_text = "correct!";
            feedback_colour = "#228B22";
        } else {
            feedback_text = "incorrect";
            feedback_colour = "#CC5500";
        }
    
        psychoJS.experiment.addData(
            "participant_response",
            participant_response
        );
    
        psychoJS.experiment.addData(
            "response_correct",
            response_is_correct ? 1 : 0
        );
    }
    feedback_message.setColor(new util.Color(feedback_colour));
    feedback_message.setText(feedback_text);
    psychoJS.experiment.addData('feedback_exposure.started', globalClock.getTime());
    feedback_exposureMaxDuration = null
    // keep track of which components have finished
    feedback_exposureComponents = [];
    feedback_exposureComponents.push(feedback_message);
    
    feedback_exposureComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function feedback_exposureRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'feedback_exposure' ---
    // get current time
    t = feedback_exposureClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *feedback_message* updates
    if (t >= 0.0 && feedback_message.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      feedback_message.tStart = t;  // (not accounting for frame time here)
      feedback_message.frameNStart = frameN;  // exact frame index
      
      feedback_message.setAutoDraw(true);
    }
    
    
    // if feedback_message is active this frame...
    if (feedback_message.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.75 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (feedback_message.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      feedback_message.tStop = t;  // not accounting for scr refresh
      feedback_message.frameNStop = frameN;  // exact frame index
      // update status
      feedback_message.status = PsychoJS.Status.FINISHED;
      feedback_message.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    feedback_exposureComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function feedback_exposureRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'feedback_exposure' ---
    feedback_exposureComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('feedback_exposure.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (feedback_exposureMaxDurationReached) {
        feedback_exposureClock.add(feedback_exposureMaxDuration);
    } else {
        feedback_exposureClock.add(0.750000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var passiveExposureRoutine2MaxDurationReached;
var passiveExposureRoutine2MaxDuration;
var passiveExposureRoutine2Components;
function passiveExposureRoutine2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'passiveExposureRoutine2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    passiveExposureRoutine2Clock.reset();
    routineTimer.reset();
    passiveExposureRoutine2MaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from route_passive_p2
    if ((trial_type !== "exposure")) {
        continueRoutine = false;
    }
    
    mp4_passive_p2.setMovie(filename);
    sentence_passive_p2.setText(target_sentence);
    // reset continue_passive_p2 to account for continued clicks & clear times on/off
    continue_passive_p2.reset()
    psychoJS.experiment.addData('passiveExposureRoutine2.started', globalClock.getTime());
    passiveExposureRoutine2MaxDuration = null
    // keep track of which components have finished
    passiveExposureRoutine2Components = [];
    passiveExposureRoutine2Components.push(mp4_passive_p2);
    passiveExposureRoutine2Components.push(sentence_passive_p2);
    passiveExposureRoutine2Components.push(continue_passive_p2);
    
    passiveExposureRoutine2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function passiveExposureRoutine2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'passiveExposureRoutine2' ---
    // get current time
    t = passiveExposureRoutine2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from route_passive_p2
    if (trial_type !== "exposure") {
        continueRoutine = false;
    }
    
    // *mp4_passive_p2* updates
    if (((trial_type == 'exposure')) && mp4_passive_p2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mp4_passive_p2.tStart = t;  // (not accounting for frame time here)
      mp4_passive_p2.frameNStart = frameN;  // exact frame index
      
      mp4_passive_p2.setAutoDraw(true);
      mp4_passive_p2.play();
    }
    
    
    // *sentence_passive_p2* updates
    if (t >= 0.0 && sentence_passive_p2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sentence_passive_p2.tStart = t;  // (not accounting for frame time here)
      sentence_passive_p2.frameNStart = frameN;  // exact frame index
      
      sentence_passive_p2.setAutoDraw(true);
    }
    
    
    // if sentence_passive_p2 is active this frame...
    if (sentence_passive_p2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continue_passive_p2* updates
    if (t >= 1 && continue_passive_p2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continue_passive_p2.tStart = t;  // (not accounting for frame time here)
      continue_passive_p2.frameNStart = frameN;  // exact frame index
      
      continue_passive_p2.setAutoDraw(true);
    }
    
    
    // if continue_passive_p2 is active this frame...
    if (continue_passive_p2.status === PsychoJS.Status.STARTED) {
    }
    
    if (continue_passive_p2.status === PsychoJS.Status.STARTED) {
      // check whether continue_passive_p2 has been pressed
      if (continue_passive_p2.isClicked) {
        if (!continue_passive_p2.wasClicked) {
          // store time of first click
          continue_passive_p2.timesOn.push(continue_passive_p2.clock.getTime());
          // store time clicked until
          continue_passive_p2.timesOff.push(continue_passive_p2.clock.getTime());
        } else {
          // update time clicked until;
          continue_passive_p2.timesOff[continue_passive_p2.timesOff.length - 1] = continue_passive_p2.clock.getTime();
        }
        if (!continue_passive_p2.wasClicked) {
          // end routine when continue_passive_p2 is clicked
          continueRoutine = false;
          
        }
        // if continue_passive_p2 is still clicked next frame, it is not a new click
        continue_passive_p2.wasClicked = true;
      } else {
        // if continue_passive_p2 is clicked next frame, it is a new click
        continue_passive_p2.wasClicked = false;
      }
    } else {
      // keep clock at 0 if continue_passive_p2 hasn't started / has finished
      continue_passive_p2.clock.reset();
      // if continue_passive_p2 is clicked next frame, it is a new click
      continue_passive_p2.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    passiveExposureRoutine2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function passiveExposureRoutine2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'passiveExposureRoutine2' ---
    passiveExposureRoutine2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('passiveExposureRoutine2.stopped', globalClock.getTime());
    mp4_passive_p2.stop();  // ensure movie has stopped at end of Routine
    psychoJS.experiment.addData('continue_passive_p2.numClicks', continue_passive_p2.numClicks);
    psychoJS.experiment.addData('continue_passive_p2.timesOn', continue_passive_p2.timesOn);
    psychoJS.experiment.addData('continue_passive_p2.timesOff', continue_passive_p2.timesOff);
    // the Routine "passiveExposureRoutine2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var chooseSentenceRoutine_Attention2MaxDurationReached;
var chooseSentenceRoutine_Attention2MaxDuration;
var chooseSentenceRoutine_Attention2Components;
function chooseSentenceRoutine_Attention2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'chooseSentenceRoutine_Attention2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    chooseSentenceRoutine_Attention2Clock.reset();
    routineTimer.reset();
    chooseSentenceRoutine_Attention2MaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from route_choose_p2
    if ((trial_type !== "choose")) {
        continueRoutine = false;
    }
    
    mp4_choose_p2.setMovie(filename);
    choose_left_p2.setText(left_sentence);
    // reset choose_left_p2 to account for continued clicks & clear times on/off
    choose_left_p2.reset()
    choose_right_p2.setText(right_sentence);
    // reset choose_right_p2 to account for continued clicks & clear times on/off
    choose_right_p2.reset()
    // Run 'Begin Routine' code from restore_choose_labels_p2
    choose_left_p2.setText(left_sentence);
    choose_right_p2.setText(right_sentence);
    psychoJS.experiment.addData('chooseSentenceRoutine_Attention2.started', globalClock.getTime());
    chooseSentenceRoutine_Attention2MaxDuration = null
    // keep track of which components have finished
    chooseSentenceRoutine_Attention2Components = [];
    chooseSentenceRoutine_Attention2Components.push(mp4_choose_p2);
    chooseSentenceRoutine_Attention2Components.push(choose_prompt_p2);
    chooseSentenceRoutine_Attention2Components.push(choose_left_p2);
    chooseSentenceRoutine_Attention2Components.push(choose_right_p2);
    
    chooseSentenceRoutine_Attention2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function chooseSentenceRoutine_Attention2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'chooseSentenceRoutine_Attention2' ---
    // get current time
    t = chooseSentenceRoutine_Attention2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from route_choose_p2
    if (trial_type !== "choose") {
        continueRoutine = false;
    }
    
    // *mp4_choose_p2* updates
    if (((trial_type == 'choose')) && mp4_choose_p2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mp4_choose_p2.tStart = t;  // (not accounting for frame time here)
      mp4_choose_p2.frameNStart = frameN;  // exact frame index
      
      mp4_choose_p2.setAutoDraw(true);
      mp4_choose_p2.play();
    }
    
    
    // *choose_prompt_p2* updates
    if (t >= 0.0 && choose_prompt_p2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choose_prompt_p2.tStart = t;  // (not accounting for frame time here)
      choose_prompt_p2.frameNStart = frameN;  // exact frame index
      
      choose_prompt_p2.setAutoDraw(true);
    }
    
    
    // if choose_prompt_p2 is active this frame...
    if (choose_prompt_p2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choose_left_p2* updates
    if (t >= 0 && choose_left_p2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choose_left_p2.tStart = t;  // (not accounting for frame time here)
      choose_left_p2.frameNStart = frameN;  // exact frame index
      
      choose_left_p2.setAutoDraw(true);
    }
    
    
    // if choose_left_p2 is active this frame...
    if (choose_left_p2.status === PsychoJS.Status.STARTED) {
    }
    
    if (choose_left_p2.status === PsychoJS.Status.STARTED) {
      // check whether choose_left_p2 has been pressed
      if (choose_left_p2.isClicked) {
        if (!choose_left_p2.wasClicked) {
          // store time of first click
          choose_left_p2.timesOn.push(choose_left_p2.clock.getTime());
          // store time clicked until
          choose_left_p2.timesOff.push(choose_left_p2.clock.getTime());
        } else {
          // update time clicked until;
          choose_left_p2.timesOff[choose_left_p2.timesOff.length - 1] = choose_left_p2.clock.getTime();
        }
        if (!choose_left_p2.wasClicked) {
          // end routine when choose_left_p2 is clicked
          continueRoutine = false;
          participant_response = "left";
        }
        // if choose_left_p2 is still clicked next frame, it is not a new click
        choose_left_p2.wasClicked = true;
      } else {
        // if choose_left_p2 is clicked next frame, it is a new click
        choose_left_p2.wasClicked = false;
      }
    } else {
      // keep clock at 0 if choose_left_p2 hasn't started / has finished
      choose_left_p2.clock.reset();
      // if choose_left_p2 is clicked next frame, it is a new click
      choose_left_p2.wasClicked = false;
    }
    
    // *choose_right_p2* updates
    if (t >= 0 && choose_right_p2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choose_right_p2.tStart = t;  // (not accounting for frame time here)
      choose_right_p2.frameNStart = frameN;  // exact frame index
      
      choose_right_p2.setAutoDraw(true);
    }
    
    
    // if choose_right_p2 is active this frame...
    if (choose_right_p2.status === PsychoJS.Status.STARTED) {
    }
    
    if (choose_right_p2.status === PsychoJS.Status.STARTED) {
      // check whether choose_right_p2 has been pressed
      if (choose_right_p2.isClicked) {
        if (!choose_right_p2.wasClicked) {
          // store time of first click
          choose_right_p2.timesOn.push(choose_right_p2.clock.getTime());
          // store time clicked until
          choose_right_p2.timesOff.push(choose_right_p2.clock.getTime());
        } else {
          // update time clicked until;
          choose_right_p2.timesOff[choose_right_p2.timesOff.length - 1] = choose_right_p2.clock.getTime();
        }
        if (!choose_right_p2.wasClicked) {
          // end routine when choose_right_p2 is clicked
          continueRoutine = false;
          participant_response = "right";
        }
        // if choose_right_p2 is still clicked next frame, it is not a new click
        choose_right_p2.wasClicked = true;
      } else {
        // if choose_right_p2 is clicked next frame, it is a new click
        choose_right_p2.wasClicked = false;
      }
    } else {
      // keep clock at 0 if choose_right_p2 hasn't started / has finished
      choose_right_p2.clock.reset();
      // if choose_right_p2 is clicked next frame, it is a new click
      choose_right_p2.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    chooseSentenceRoutine_Attention2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function chooseSentenceRoutine_Attention2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'chooseSentenceRoutine_Attention2' ---
    chooseSentenceRoutine_Attention2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('chooseSentenceRoutine_Attention2.stopped', globalClock.getTime());
    mp4_choose_p2.stop();  // ensure movie has stopped at end of Routine
    psychoJS.experiment.addData('choose_left_p2.numClicks', choose_left_p2.numClicks);
    psychoJS.experiment.addData('choose_left_p2.timesOn', choose_left_p2.timesOn);
    psychoJS.experiment.addData('choose_left_p2.timesOff', choose_left_p2.timesOff);
    psychoJS.experiment.addData('choose_right_p2.numClicks', choose_right_p2.numClicks);
    psychoJS.experiment.addData('choose_right_p2.timesOn', choose_right_p2.timesOn);
    psychoJS.experiment.addData('choose_right_p2.timesOff', choose_right_p2.timesOff);
    // the Routine "chooseSentenceRoutine_Attention2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var matchRoutine_Evaluation2MaxDurationReached;
var matchRoutine_Evaluation2MaxDuration;
var matchRoutine_Evaluation2Components;
function matchRoutine_Evaluation2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'matchRoutine_Evaluation2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    matchRoutine_Evaluation2Clock.reset();
    routineTimer.reset();
    matchRoutine_Evaluation2MaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from route_match_p2
    if ((trial_type !== "match")) {
        continueRoutine = false;
    }
    
    mp4_match_p2.setMovie(filename);
    sentence_match_p2.setText(presented_sentence);
    // reset match_yes_p2 to account for continued clicks & clear times on/off
    match_yes_p2.reset()
    // reset match_no_p2 to account for continued clicks & clear times on/off
    match_no_p2.reset()
    psychoJS.experiment.addData('matchRoutine_Evaluation2.started', globalClock.getTime());
    matchRoutine_Evaluation2MaxDuration = null
    // keep track of which components have finished
    matchRoutine_Evaluation2Components = [];
    matchRoutine_Evaluation2Components.push(mp4_match_p2);
    matchRoutine_Evaluation2Components.push(match_prompt_p2);
    matchRoutine_Evaluation2Components.push(sentence_match_p2);
    matchRoutine_Evaluation2Components.push(match_yes_p2);
    matchRoutine_Evaluation2Components.push(match_no_p2);
    
    matchRoutine_Evaluation2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function matchRoutine_Evaluation2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'matchRoutine_Evaluation2' ---
    // get current time
    t = matchRoutine_Evaluation2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from route_match_p2
    if (trial_type !== "match") {
        continueRoutine = false;
    }
    
    // *mp4_match_p2* updates
    if (((trial_type == 'match')) && mp4_match_p2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mp4_match_p2.tStart = t;  // (not accounting for frame time here)
      mp4_match_p2.frameNStart = frameN;  // exact frame index
      
      mp4_match_p2.setAutoDraw(true);
      mp4_match_p2.play();
    }
    
    
    // *match_prompt_p2* updates
    if (t >= 0.0 && match_prompt_p2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      match_prompt_p2.tStart = t;  // (not accounting for frame time here)
      match_prompt_p2.frameNStart = frameN;  // exact frame index
      
      match_prompt_p2.setAutoDraw(true);
    }
    
    
    // if match_prompt_p2 is active this frame...
    if (match_prompt_p2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *sentence_match_p2* updates
    if (t >= 0.0 && sentence_match_p2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sentence_match_p2.tStart = t;  // (not accounting for frame time here)
      sentence_match_p2.frameNStart = frameN;  // exact frame index
      
      sentence_match_p2.setAutoDraw(true);
    }
    
    
    // if sentence_match_p2 is active this frame...
    if (sentence_match_p2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *match_yes_p2* updates
    if (t >= 0 && match_yes_p2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      match_yes_p2.tStart = t;  // (not accounting for frame time here)
      match_yes_p2.frameNStart = frameN;  // exact frame index
      
      match_yes_p2.setAutoDraw(true);
    }
    
    
    // if match_yes_p2 is active this frame...
    if (match_yes_p2.status === PsychoJS.Status.STARTED) {
    }
    
    if (match_yes_p2.status === PsychoJS.Status.STARTED) {
      // check whether match_yes_p2 has been pressed
      if (match_yes_p2.isClicked) {
        if (!match_yes_p2.wasClicked) {
          // store time of first click
          match_yes_p2.timesOn.push(match_yes_p2.clock.getTime());
          // store time clicked until
          match_yes_p2.timesOff.push(match_yes_p2.clock.getTime());
        } else {
          // update time clicked until;
          match_yes_p2.timesOff[match_yes_p2.timesOff.length - 1] = match_yes_p2.clock.getTime();
        }
        if (!match_yes_p2.wasClicked) {
          // end routine when match_yes_p2 is clicked
          continueRoutine = false;
          participant_response = "yes";
        }
        // if match_yes_p2 is still clicked next frame, it is not a new click
        match_yes_p2.wasClicked = true;
      } else {
        // if match_yes_p2 is clicked next frame, it is a new click
        match_yes_p2.wasClicked = false;
      }
    } else {
      // keep clock at 0 if match_yes_p2 hasn't started / has finished
      match_yes_p2.clock.reset();
      // if match_yes_p2 is clicked next frame, it is a new click
      match_yes_p2.wasClicked = false;
    }
    
    // *match_no_p2* updates
    if (t >= 0 && match_no_p2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      match_no_p2.tStart = t;  // (not accounting for frame time here)
      match_no_p2.frameNStart = frameN;  // exact frame index
      
      match_no_p2.setAutoDraw(true);
    }
    
    
    // if match_no_p2 is active this frame...
    if (match_no_p2.status === PsychoJS.Status.STARTED) {
    }
    
    if (match_no_p2.status === PsychoJS.Status.STARTED) {
      // check whether match_no_p2 has been pressed
      if (match_no_p2.isClicked) {
        if (!match_no_p2.wasClicked) {
          // store time of first click
          match_no_p2.timesOn.push(match_no_p2.clock.getTime());
          // store time clicked until
          match_no_p2.timesOff.push(match_no_p2.clock.getTime());
        } else {
          // update time clicked until;
          match_no_p2.timesOff[match_no_p2.timesOff.length - 1] = match_no_p2.clock.getTime();
        }
        if (!match_no_p2.wasClicked) {
          // end routine when match_no_p2 is clicked
          continueRoutine = false;
          participant_response = "no";
        }
        // if match_no_p2 is still clicked next frame, it is not a new click
        match_no_p2.wasClicked = true;
      } else {
        // if match_no_p2 is clicked next frame, it is a new click
        match_no_p2.wasClicked = false;
      }
    } else {
      // keep clock at 0 if match_no_p2 hasn't started / has finished
      match_no_p2.clock.reset();
      // if match_no_p2 is clicked next frame, it is a new click
      match_no_p2.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    matchRoutine_Evaluation2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function matchRoutine_Evaluation2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'matchRoutine_Evaluation2' ---
    matchRoutine_Evaluation2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('matchRoutine_Evaluation2.stopped', globalClock.getTime());
    mp4_match_p2.stop();  // ensure movie has stopped at end of Routine
    psychoJS.experiment.addData('match_yes_p2.numClicks', match_yes_p2.numClicks);
    psychoJS.experiment.addData('match_yes_p2.timesOn', match_yes_p2.timesOn);
    psychoJS.experiment.addData('match_yes_p2.timesOff', match_yes_p2.timesOff);
    psychoJS.experiment.addData('match_no_p2.numClicks', match_no_p2.numClicks);
    psychoJS.experiment.addData('match_no_p2.timesOn', match_no_p2.timesOn);
    psychoJS.experiment.addData('match_no_p2.timesOff', match_no_p2.timesOff);
    // the Routine "matchRoutine_Evaluation2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var test_instructionsMaxDurationReached;
var test_instructionsMaxDuration;
var test_instructionsComponents;
function test_instructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'test_instructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    test_instructionsClock.reset();
    routineTimer.reset();
    test_instructionsMaxDurationReached = false;
    // update component parameters for each repeat
    // reset start_test_p3 to account for continued clicks & clear times on/off
    start_test_p3.reset()
    psychoJS.experiment.addData('test_instructions.started', globalClock.getTime());
    test_instructionsMaxDuration = null
    // keep track of which components have finished
    test_instructionsComponents = [];
    test_instructionsComponents.push(instructions_text_p3);
    test_instructionsComponents.push(start_test_p3);
    
    test_instructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function test_instructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'test_instructions' ---
    // get current time
    t = test_instructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *instructions_text_p3* updates
    if (t >= 0.0 && instructions_text_p3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instructions_text_p3.tStart = t;  // (not accounting for frame time here)
      instructions_text_p3.frameNStart = frameN;  // exact frame index
      
      instructions_text_p3.setAutoDraw(true);
    }
    
    
    // if instructions_text_p3 is active this frame...
    if (instructions_text_p3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *start_test_p3* updates
    if (t >= 3 && start_test_p3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      start_test_p3.tStart = t;  // (not accounting for frame time here)
      start_test_p3.frameNStart = frameN;  // exact frame index
      
      start_test_p3.setAutoDraw(true);
    }
    
    
    // if start_test_p3 is active this frame...
    if (start_test_p3.status === PsychoJS.Status.STARTED) {
    }
    
    if (start_test_p3.status === PsychoJS.Status.STARTED) {
      // check whether start_test_p3 has been pressed
      if (start_test_p3.isClicked) {
        if (!start_test_p3.wasClicked) {
          // store time of first click
          start_test_p3.timesOn.push(start_test_p3.clock.getTime());
          // store time clicked until
          start_test_p3.timesOff.push(start_test_p3.clock.getTime());
        } else {
          // update time clicked until;
          start_test_p3.timesOff[start_test_p3.timesOff.length - 1] = start_test_p3.clock.getTime();
        }
        if (!start_test_p3.wasClicked) {
          // end routine when start_test_p3 is clicked
          continueRoutine = false;
          
        }
        // if start_test_p3 is still clicked next frame, it is not a new click
        start_test_p3.wasClicked = true;
      } else {
        // if start_test_p3 is clicked next frame, it is a new click
        start_test_p3.wasClicked = false;
      }
    } else {
      // keep clock at 0 if start_test_p3 hasn't started / has finished
      start_test_p3.clock.reset();
      // if start_test_p3 is clicked next frame, it is a new click
      start_test_p3.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    test_instructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function test_instructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'test_instructions' ---
    test_instructionsComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('test_instructions.stopped', globalClock.getTime());
    psychoJS.experiment.addData('start_test_p3.numClicks', start_test_p3.numClicks);
    psychoJS.experiment.addData('start_test_p3.timesOn', start_test_p3.timesOn);
    psychoJS.experiment.addData('start_test_p3.timesOff', start_test_p3.timesOff);
    // the Routine "test_instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var p3_fix_crossMaxDurationReached;
var p3_fix_crossMaxDuration;
var p3_fix_crossComponents;
function p3_fix_crossRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'p3_fix_cross' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    p3_fix_crossClock.reset(routineTimer.getTime());
    routineTimer.add(1.000000);
    p3_fix_crossMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('p3_fix_cross.started', globalClock.getTime());
    p3_fix_crossMaxDuration = null
    // keep track of which components have finished
    p3_fix_crossComponents = [];
    p3_fix_crossComponents.push(fixation_p3);
    
    p3_fix_crossComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function p3_fix_crossRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'p3_fix_cross' ---
    // get current time
    t = p3_fix_crossClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fixation_p3* updates
    if (t >= 0.0 && fixation_p3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fixation_p3.tStart = t;  // (not accounting for frame time here)
      fixation_p3.frameNStart = frameN;  // exact frame index
      
      fixation_p3.setAutoDraw(true);
    }
    
    
    // if fixation_p3 is active this frame...
    if (fixation_p3.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (fixation_p3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      fixation_p3.tStop = t;  // not accounting for scr refresh
      fixation_p3.frameNStop = frameN;  // exact frame index
      // update status
      fixation_p3.status = PsychoJS.Status.FINISHED;
      fixation_p3.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    p3_fix_crossComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function p3_fix_crossRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'p3_fix_cross' ---
    p3_fix_crossComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('p3_fix_cross.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (p3_fix_crossMaxDurationReached) {
        p3_fix_crossClock.add(p3_fix_crossMaxDuration);
    } else {
        p3_fix_crossClock.add(1.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var matchRoutine_EvaluationTestMaxDurationReached;
var matchRoutine_EvaluationTestMaxDuration;
var matchRoutine_EvaluationTestComponents;
function matchRoutine_EvaluationTestRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'matchRoutine_EvaluationTest' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    matchRoutine_EvaluationTestClock.reset();
    routineTimer.reset();
    matchRoutine_EvaluationTestMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from route_match_p3
    if ((trial_type !== "match")) {
        continueRoutine = false;
    }
    
    mp4_match_p3.setMovie(filename);
    sentence_match_p3.setText(target_sentence);
    // reset match_no_p3 to account for continued clicks & clear times on/off
    match_no_p3.reset()
    // reset match_yes_p3 to account for continued clicks & clear times on/off
    match_yes_p3.reset()
    psychoJS.experiment.addData('matchRoutine_EvaluationTest.started', globalClock.getTime());
    matchRoutine_EvaluationTestMaxDuration = null
    // keep track of which components have finished
    matchRoutine_EvaluationTestComponents = [];
    matchRoutine_EvaluationTestComponents.push(mp4_match_p3);
    matchRoutine_EvaluationTestComponents.push(match_prompt_p3);
    matchRoutine_EvaluationTestComponents.push(sentence_match_p3);
    matchRoutine_EvaluationTestComponents.push(match_no_p3);
    matchRoutine_EvaluationTestComponents.push(match_yes_p3);
    
    matchRoutine_EvaluationTestComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function matchRoutine_EvaluationTestRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'matchRoutine_EvaluationTest' ---
    // get current time
    t = matchRoutine_EvaluationTestClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from route_match_p3
    if (trial_type !== "match") {
        continueRoutine = false;
    }
    
    // *mp4_match_p3* updates
    if (((trial_type == 'match')) && mp4_match_p3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mp4_match_p3.tStart = t;  // (not accounting for frame time here)
      mp4_match_p3.frameNStart = frameN;  // exact frame index
      
      mp4_match_p3.setAutoDraw(true);
      mp4_match_p3.play();
    }
    
    
    // *match_prompt_p3* updates
    if (t >= 0.0 && match_prompt_p3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      match_prompt_p3.tStart = t;  // (not accounting for frame time here)
      match_prompt_p3.frameNStart = frameN;  // exact frame index
      
      match_prompt_p3.setAutoDraw(true);
    }
    
    
    // if match_prompt_p3 is active this frame...
    if (match_prompt_p3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *sentence_match_p3* updates
    if (t >= 0.0 && sentence_match_p3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sentence_match_p3.tStart = t;  // (not accounting for frame time here)
      sentence_match_p3.frameNStart = frameN;  // exact frame index
      
      sentence_match_p3.setAutoDraw(true);
    }
    
    
    // if sentence_match_p3 is active this frame...
    if (sentence_match_p3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *match_no_p3* updates
    if (t >= 0 && match_no_p3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      match_no_p3.tStart = t;  // (not accounting for frame time here)
      match_no_p3.frameNStart = frameN;  // exact frame index
      
      match_no_p3.setAutoDraw(true);
    }
    
    
    // if match_no_p3 is active this frame...
    if (match_no_p3.status === PsychoJS.Status.STARTED) {
    }
    
    if (match_no_p3.status === PsychoJS.Status.STARTED) {
      // check whether match_no_p3 has been pressed
      if (match_no_p3.isClicked) {
        if (!match_no_p3.wasClicked) {
          // store time of first click
          match_no_p3.timesOn.push(match_no_p3.clock.getTime());
          // store time clicked until
          match_no_p3.timesOff.push(match_no_p3.clock.getTime());
        } else {
          // update time clicked until;
          match_no_p3.timesOff[match_no_p3.timesOff.length - 1] = match_no_p3.clock.getTime();
        }
        if (!match_no_p3.wasClicked) {
          // end routine when match_no_p3 is clicked
          continueRoutine = false;
          
        }
        // if match_no_p3 is still clicked next frame, it is not a new click
        match_no_p3.wasClicked = true;
      } else {
        // if match_no_p3 is clicked next frame, it is a new click
        match_no_p3.wasClicked = false;
      }
    } else {
      // keep clock at 0 if match_no_p3 hasn't started / has finished
      match_no_p3.clock.reset();
      // if match_no_p3 is clicked next frame, it is a new click
      match_no_p3.wasClicked = false;
    }
    
    // *match_yes_p3* updates
    if (t >= 0 && match_yes_p3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      match_yes_p3.tStart = t;  // (not accounting for frame time here)
      match_yes_p3.frameNStart = frameN;  // exact frame index
      
      match_yes_p3.setAutoDraw(true);
    }
    
    
    // if match_yes_p3 is active this frame...
    if (match_yes_p3.status === PsychoJS.Status.STARTED) {
    }
    
    if (match_yes_p3.status === PsychoJS.Status.STARTED) {
      // check whether match_yes_p3 has been pressed
      if (match_yes_p3.isClicked) {
        if (!match_yes_p3.wasClicked) {
          // store time of first click
          match_yes_p3.timesOn.push(match_yes_p3.clock.getTime());
          // store time clicked until
          match_yes_p3.timesOff.push(match_yes_p3.clock.getTime());
        } else {
          // update time clicked until;
          match_yes_p3.timesOff[match_yes_p3.timesOff.length - 1] = match_yes_p3.clock.getTime();
        }
        if (!match_yes_p3.wasClicked) {
          // end routine when match_yes_p3 is clicked
          continueRoutine = false;
          
        }
        // if match_yes_p3 is still clicked next frame, it is not a new click
        match_yes_p3.wasClicked = true;
      } else {
        // if match_yes_p3 is clicked next frame, it is a new click
        match_yes_p3.wasClicked = false;
      }
    } else {
      // keep clock at 0 if match_yes_p3 hasn't started / has finished
      match_yes_p3.clock.reset();
      // if match_yes_p3 is clicked next frame, it is a new click
      match_yes_p3.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    matchRoutine_EvaluationTestComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function matchRoutine_EvaluationTestRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'matchRoutine_EvaluationTest' ---
    matchRoutine_EvaluationTestComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('matchRoutine_EvaluationTest.stopped', globalClock.getTime());
    mp4_match_p3.stop();  // ensure movie has stopped at end of Routine
    psychoJS.experiment.addData('match_no_p3.numClicks', match_no_p3.numClicks);
    psychoJS.experiment.addData('match_no_p3.timesOn', match_no_p3.timesOn);
    psychoJS.experiment.addData('match_no_p3.timesOff', match_no_p3.timesOff);
    psychoJS.experiment.addData('match_yes_p3.numClicks', match_yes_p3.numClicks);
    psychoJS.experiment.addData('match_yes_p3.timesOn', match_yes_p3.timesOn);
    psychoJS.experiment.addData('match_yes_p3.timesOff', match_yes_p3.timesOff);
    // the Routine "matchRoutine_EvaluationTest" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var sentenceBuildRoutine_TestMaxDurationReached;
var selected_words;
var built_sentence;
var build_message;
var word_buttons;
var last_word_clicks;
var last_undo_clicks;
var last_clear_clicks;
var last_submit_clicks;
var sentenceBuildRoutine_TestMaxDuration;
var sentenceBuildRoutine_TestComponents;
function sentenceBuildRoutine_TestRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'sentenceBuildRoutine_Test' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    sentenceBuildRoutine_TestClock.reset();
    routineTimer.reset();
    sentenceBuildRoutine_TestMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from route_build_test
    if ((trial_type !== "build")) {
        continueRoutine = false;
    }
    
    mp4_build_test.setMovie(filename);
    // reset word_spickle_test to account for continued clicks & clear times on/off
    word_spickle_test.reset()
    // reset word_smoodle_test to account for continued clicks & clear times on/off
    word_smoodle_test.reset()
    // reset word_impo_test to account for continued clicks & clear times on/off
    word_impo_test.reset()
    // reset word_ulpa_test to account for continued clicks & clear times on/off
    word_ulpa_test.reset()
    // reset word_brank_test to account for continued clicks & clear times on/off
    word_brank_test.reset()
    // reset word_nibrank_test to account for continued clicks & clear times on/off
    word_nibrank_test.reset()
    // reset word_swoot_test to account for continued clicks & clear times on/off
    word_swoot_test.reset()
    // reset word_strat_test to account for continued clicks & clear times on/off
    word_strat_test.reset()
    // reset word_roroto_test to account for continued clicks & clear times on/off
    word_roroto_test.reset()
    // reset word_nonoro_test to account for continued clicks & clear times on/off
    word_nonoro_test.reset()
    // reset word_purpun_test to account for continued clicks & clear times on/off
    word_purpun_test.reset()
    // reset word_oran_test to account for continued clicks & clear times on/off
    word_oran_test.reset()
    // reset word_muvu_test to account for continued clicks & clear times on/off
    word_muvu_test.reset()
    // reset undo_build_test to account for continued clicks & clear times on/off
    undo_build_test.reset()
    // reset clear_build_test to account for continued clicks & clear times on/off
    clear_build_test.reset()
    // reset submit_build_test to account for continued clicks & clear times on/off
    submit_build_test.reset()
    // Run 'Begin Routine' code from build_logic_test
    selected_words = [];
    built_sentence = "";
    build_message = "";
    
    word_buttons = [
        [word_spickle_test, "spickle"],
        [word_smoodle_test, "smoodle"],
        [word_impo_test, "impo"],
        [word_ulpa_test, "ulpa"],
        [word_brank_test, "brank"],
        [word_nibrank_test, "nibrank"],
        [word_swoot_test, "swoot"],
        [word_strat_test, "strat"],
        [word_roroto_test, "roroto"],
        [word_nonoro_test, "nonoro"],
        [word_purpun_test, "purpun"],
        [word_oran_test, "oran"],
        [word_gren_test, "gren"],
        [word_bloon_test, "bloon"],
        [word_muvu_test, "muvu"]
    ];
    
    last_word_clicks = [];
    
    for (var i = 0; i < word_buttons.length; i++) {
        last_word_clicks.push(word_buttons[i][0].numClicks);
    }
    
    last_undo_clicks = undo_build_test.numClicks;
    last_clear_clicks = clear_build_test.numClicks;
    last_submit_clicks = submit_build_test.numClicks;
    psychoJS.experiment.addData('sentenceBuildRoutine_Test.started', globalClock.getTime());
    sentenceBuildRoutine_TestMaxDuration = null
    // keep track of which components have finished
    sentenceBuildRoutine_TestComponents = [];
    sentenceBuildRoutine_TestComponents.push(mp4_build_test);
    sentenceBuildRoutine_TestComponents.push(build_prompt_test_text);
    sentenceBuildRoutine_TestComponents.push(built_sentence_test);
    sentenceBuildRoutine_TestComponents.push(word_spickle_test);
    sentenceBuildRoutine_TestComponents.push(word_smoodle_test);
    sentenceBuildRoutine_TestComponents.push(word_impo_test);
    sentenceBuildRoutine_TestComponents.push(word_ulpa_test);
    sentenceBuildRoutine_TestComponents.push(word_brank_test);
    sentenceBuildRoutine_TestComponents.push(word_nibrank_test);
    sentenceBuildRoutine_TestComponents.push(word_swoot_test);
    sentenceBuildRoutine_TestComponents.push(word_strat_test);
    sentenceBuildRoutine_TestComponents.push(word_roroto_test);
    sentenceBuildRoutine_TestComponents.push(word_nonoro_test);
    sentenceBuildRoutine_TestComponents.push(word_purpun_test);
    sentenceBuildRoutine_TestComponents.push(word_oran_test);
    sentenceBuildRoutine_TestComponents.push(word_muvu_test);
    sentenceBuildRoutine_TestComponents.push(undo_build_test);
    sentenceBuildRoutine_TestComponents.push(clear_build_test);
    sentenceBuildRoutine_TestComponents.push(submit_build_test);
    sentenceBuildRoutine_TestComponents.push(build_warningmessage_text);
    
    sentenceBuildRoutine_TestComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function sentenceBuildRoutine_TestRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'sentenceBuildRoutine_Test' ---
    // get current time
    t = sentenceBuildRoutine_TestClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from route_build_test
    if (trial_type !== "build") {
        continueRoutine = false;
    }
    
    // *mp4_build_test* updates
    if (((trial_type == 'build')) && mp4_build_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mp4_build_test.tStart = t;  // (not accounting for frame time here)
      mp4_build_test.frameNStart = frameN;  // exact frame index
      
      mp4_build_test.setAutoDraw(true);
      mp4_build_test.play();
    }
    
    
    // *build_prompt_test_text* updates
    if (t >= 0.0 && build_prompt_test_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      build_prompt_test_text.tStart = t;  // (not accounting for frame time here)
      build_prompt_test_text.frameNStart = frameN;  // exact frame index
      
      build_prompt_test_text.setAutoDraw(true);
    }
    
    
    // if build_prompt_test_text is active this frame...
    if (build_prompt_test_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *built_sentence_test* updates
    if (t >= 0.0 && built_sentence_test.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      built_sentence_test.setText(built_sentence, false);
      // keep track of start time/frame for later
      built_sentence_test.tStart = t;  // (not accounting for frame time here)
      built_sentence_test.frameNStart = frameN;  // exact frame index
      
      built_sentence_test.setAutoDraw(true);
    }
    
    
    // if built_sentence_test is active this frame...
    if (built_sentence_test.status === PsychoJS.Status.STARTED) {
      // update params
      built_sentence_test.setText(built_sentence, false);
    }
    
    
    // *word_spickle_test* updates
    if (t >= 0.0 && word_spickle_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_spickle_test.tStart = t;  // (not accounting for frame time here)
      word_spickle_test.frameNStart = frameN;  // exact frame index
      
      word_spickle_test.setAutoDraw(true);
    }
    
    
    // if word_spickle_test is active this frame...
    if (word_spickle_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_spickle_test.status === PsychoJS.Status.STARTED) {
      // check whether word_spickle_test has been pressed
      if (word_spickle_test.isClicked) {
        if (!word_spickle_test.wasClicked) {
          // store time of first click
          word_spickle_test.timesOn.push(word_spickle_test.clock.getTime());
          // store time clicked until
          word_spickle_test.timesOff.push(word_spickle_test.clock.getTime());
        } else {
          // update time clicked until;
          word_spickle_test.timesOff[word_spickle_test.timesOff.length - 1] = word_spickle_test.clock.getTime();
        }
        if (!word_spickle_test.wasClicked) {
          
        }
        // if word_spickle_test is still clicked next frame, it is not a new click
        word_spickle_test.wasClicked = true;
      } else {
        // if word_spickle_test is clicked next frame, it is a new click
        word_spickle_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_spickle_test hasn't started / has finished
      word_spickle_test.clock.reset();
      // if word_spickle_test is clicked next frame, it is a new click
      word_spickle_test.wasClicked = false;
    }
    
    // *word_smoodle_test* updates
    if (t >= 0.0 && word_smoodle_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_smoodle_test.tStart = t;  // (not accounting for frame time here)
      word_smoodle_test.frameNStart = frameN;  // exact frame index
      
      word_smoodle_test.setAutoDraw(true);
    }
    
    
    // if word_smoodle_test is active this frame...
    if (word_smoodle_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_smoodle_test.status === PsychoJS.Status.STARTED) {
      // check whether word_smoodle_test has been pressed
      if (word_smoodle_test.isClicked) {
        if (!word_smoodle_test.wasClicked) {
          // store time of first click
          word_smoodle_test.timesOn.push(word_smoodle_test.clock.getTime());
          // store time clicked until
          word_smoodle_test.timesOff.push(word_smoodle_test.clock.getTime());
        } else {
          // update time clicked until;
          word_smoodle_test.timesOff[word_smoodle_test.timesOff.length - 1] = word_smoodle_test.clock.getTime();
        }
        if (!word_smoodle_test.wasClicked) {
          
        }
        // if word_smoodle_test is still clicked next frame, it is not a new click
        word_smoodle_test.wasClicked = true;
      } else {
        // if word_smoodle_test is clicked next frame, it is a new click
        word_smoodle_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_smoodle_test hasn't started / has finished
      word_smoodle_test.clock.reset();
      // if word_smoodle_test is clicked next frame, it is a new click
      word_smoodle_test.wasClicked = false;
    }
    
    // *word_impo_test* updates
    if (t >= 0.0 && word_impo_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_impo_test.tStart = t;  // (not accounting for frame time here)
      word_impo_test.frameNStart = frameN;  // exact frame index
      
      word_impo_test.setAutoDraw(true);
    }
    
    
    // if word_impo_test is active this frame...
    if (word_impo_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_impo_test.status === PsychoJS.Status.STARTED) {
      // check whether word_impo_test has been pressed
      if (word_impo_test.isClicked) {
        if (!word_impo_test.wasClicked) {
          // store time of first click
          word_impo_test.timesOn.push(word_impo_test.clock.getTime());
          // store time clicked until
          word_impo_test.timesOff.push(word_impo_test.clock.getTime());
        } else {
          // update time clicked until;
          word_impo_test.timesOff[word_impo_test.timesOff.length - 1] = word_impo_test.clock.getTime();
        }
        if (!word_impo_test.wasClicked) {
          
        }
        // if word_impo_test is still clicked next frame, it is not a new click
        word_impo_test.wasClicked = true;
      } else {
        // if word_impo_test is clicked next frame, it is a new click
        word_impo_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_impo_test hasn't started / has finished
      word_impo_test.clock.reset();
      // if word_impo_test is clicked next frame, it is a new click
      word_impo_test.wasClicked = false;
    }
    
    // *word_ulpa_test* updates
    if (t >= 0.0 && word_ulpa_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_ulpa_test.tStart = t;  // (not accounting for frame time here)
      word_ulpa_test.frameNStart = frameN;  // exact frame index
      
      word_ulpa_test.setAutoDraw(true);
    }
    
    
    // if word_ulpa_test is active this frame...
    if (word_ulpa_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_ulpa_test.status === PsychoJS.Status.STARTED) {
      // check whether word_ulpa_test has been pressed
      if (word_ulpa_test.isClicked) {
        if (!word_ulpa_test.wasClicked) {
          // store time of first click
          word_ulpa_test.timesOn.push(word_ulpa_test.clock.getTime());
          // store time clicked until
          word_ulpa_test.timesOff.push(word_ulpa_test.clock.getTime());
        } else {
          // update time clicked until;
          word_ulpa_test.timesOff[word_ulpa_test.timesOff.length - 1] = word_ulpa_test.clock.getTime();
        }
        if (!word_ulpa_test.wasClicked) {
          
        }
        // if word_ulpa_test is still clicked next frame, it is not a new click
        word_ulpa_test.wasClicked = true;
      } else {
        // if word_ulpa_test is clicked next frame, it is a new click
        word_ulpa_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_ulpa_test hasn't started / has finished
      word_ulpa_test.clock.reset();
      // if word_ulpa_test is clicked next frame, it is a new click
      word_ulpa_test.wasClicked = false;
    }
    
    // *word_brank_test* updates
    if (t >= 0.0 && word_brank_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_brank_test.tStart = t;  // (not accounting for frame time here)
      word_brank_test.frameNStart = frameN;  // exact frame index
      
      word_brank_test.setAutoDraw(true);
    }
    
    
    // if word_brank_test is active this frame...
    if (word_brank_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_brank_test.status === PsychoJS.Status.STARTED) {
      // check whether word_brank_test has been pressed
      if (word_brank_test.isClicked) {
        if (!word_brank_test.wasClicked) {
          // store time of first click
          word_brank_test.timesOn.push(word_brank_test.clock.getTime());
          // store time clicked until
          word_brank_test.timesOff.push(word_brank_test.clock.getTime());
        } else {
          // update time clicked until;
          word_brank_test.timesOff[word_brank_test.timesOff.length - 1] = word_brank_test.clock.getTime();
        }
        if (!word_brank_test.wasClicked) {
          
        }
        // if word_brank_test is still clicked next frame, it is not a new click
        word_brank_test.wasClicked = true;
      } else {
        // if word_brank_test is clicked next frame, it is a new click
        word_brank_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_brank_test hasn't started / has finished
      word_brank_test.clock.reset();
      // if word_brank_test is clicked next frame, it is a new click
      word_brank_test.wasClicked = false;
    }
    
    // *word_nibrank_test* updates
    if (t >= 0.0 && word_nibrank_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_nibrank_test.tStart = t;  // (not accounting for frame time here)
      word_nibrank_test.frameNStart = frameN;  // exact frame index
      
      word_nibrank_test.setAutoDraw(true);
    }
    
    
    // if word_nibrank_test is active this frame...
    if (word_nibrank_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_nibrank_test.status === PsychoJS.Status.STARTED) {
      // check whether word_nibrank_test has been pressed
      if (word_nibrank_test.isClicked) {
        if (!word_nibrank_test.wasClicked) {
          // store time of first click
          word_nibrank_test.timesOn.push(word_nibrank_test.clock.getTime());
          // store time clicked until
          word_nibrank_test.timesOff.push(word_nibrank_test.clock.getTime());
        } else {
          // update time clicked until;
          word_nibrank_test.timesOff[word_nibrank_test.timesOff.length - 1] = word_nibrank_test.clock.getTime();
        }
        if (!word_nibrank_test.wasClicked) {
          
        }
        // if word_nibrank_test is still clicked next frame, it is not a new click
        word_nibrank_test.wasClicked = true;
      } else {
        // if word_nibrank_test is clicked next frame, it is a new click
        word_nibrank_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_nibrank_test hasn't started / has finished
      word_nibrank_test.clock.reset();
      // if word_nibrank_test is clicked next frame, it is a new click
      word_nibrank_test.wasClicked = false;
    }
    
    // *word_swoot_test* updates
    if (t >= 0.0 && word_swoot_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_swoot_test.tStart = t;  // (not accounting for frame time here)
      word_swoot_test.frameNStart = frameN;  // exact frame index
      
      word_swoot_test.setAutoDraw(true);
    }
    
    
    // if word_swoot_test is active this frame...
    if (word_swoot_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_swoot_test.status === PsychoJS.Status.STARTED) {
      // check whether word_swoot_test has been pressed
      if (word_swoot_test.isClicked) {
        if (!word_swoot_test.wasClicked) {
          // store time of first click
          word_swoot_test.timesOn.push(word_swoot_test.clock.getTime());
          // store time clicked until
          word_swoot_test.timesOff.push(word_swoot_test.clock.getTime());
        } else {
          // update time clicked until;
          word_swoot_test.timesOff[word_swoot_test.timesOff.length - 1] = word_swoot_test.clock.getTime();
        }
        if (!word_swoot_test.wasClicked) {
          
        }
        // if word_swoot_test is still clicked next frame, it is not a new click
        word_swoot_test.wasClicked = true;
      } else {
        // if word_swoot_test is clicked next frame, it is a new click
        word_swoot_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_swoot_test hasn't started / has finished
      word_swoot_test.clock.reset();
      // if word_swoot_test is clicked next frame, it is a new click
      word_swoot_test.wasClicked = false;
    }
    
    // *word_strat_test* updates
    if (t >= 0.0 && word_strat_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_strat_test.tStart = t;  // (not accounting for frame time here)
      word_strat_test.frameNStart = frameN;  // exact frame index
      
      word_strat_test.setAutoDraw(true);
    }
    
    
    // if word_strat_test is active this frame...
    if (word_strat_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_strat_test.status === PsychoJS.Status.STARTED) {
      // check whether word_strat_test has been pressed
      if (word_strat_test.isClicked) {
        if (!word_strat_test.wasClicked) {
          // store time of first click
          word_strat_test.timesOn.push(word_strat_test.clock.getTime());
          // store time clicked until
          word_strat_test.timesOff.push(word_strat_test.clock.getTime());
        } else {
          // update time clicked until;
          word_strat_test.timesOff[word_strat_test.timesOff.length - 1] = word_strat_test.clock.getTime();
        }
        if (!word_strat_test.wasClicked) {
          
        }
        // if word_strat_test is still clicked next frame, it is not a new click
        word_strat_test.wasClicked = true;
      } else {
        // if word_strat_test is clicked next frame, it is a new click
        word_strat_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_strat_test hasn't started / has finished
      word_strat_test.clock.reset();
      // if word_strat_test is clicked next frame, it is a new click
      word_strat_test.wasClicked = false;
    }
    
    // *word_roroto_test* updates
    if (t >= 0.0 && word_roroto_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_roroto_test.tStart = t;  // (not accounting for frame time here)
      word_roroto_test.frameNStart = frameN;  // exact frame index
      
      word_roroto_test.setAutoDraw(true);
    }
    
    
    // if word_roroto_test is active this frame...
    if (word_roroto_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_roroto_test.status === PsychoJS.Status.STARTED) {
      // check whether word_roroto_test has been pressed
      if (word_roroto_test.isClicked) {
        if (!word_roroto_test.wasClicked) {
          // store time of first click
          word_roroto_test.timesOn.push(word_roroto_test.clock.getTime());
          // store time clicked until
          word_roroto_test.timesOff.push(word_roroto_test.clock.getTime());
        } else {
          // update time clicked until;
          word_roroto_test.timesOff[word_roroto_test.timesOff.length - 1] = word_roroto_test.clock.getTime();
        }
        if (!word_roroto_test.wasClicked) {
          
        }
        // if word_roroto_test is still clicked next frame, it is not a new click
        word_roroto_test.wasClicked = true;
      } else {
        // if word_roroto_test is clicked next frame, it is a new click
        word_roroto_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_roroto_test hasn't started / has finished
      word_roroto_test.clock.reset();
      // if word_roroto_test is clicked next frame, it is a new click
      word_roroto_test.wasClicked = false;
    }
    
    // *word_nonoro_test* updates
    if (t >= 0.0 && word_nonoro_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_nonoro_test.tStart = t;  // (not accounting for frame time here)
      word_nonoro_test.frameNStart = frameN;  // exact frame index
      
      word_nonoro_test.setAutoDraw(true);
    }
    
    
    // if word_nonoro_test is active this frame...
    if (word_nonoro_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_nonoro_test.status === PsychoJS.Status.STARTED) {
      // check whether word_nonoro_test has been pressed
      if (word_nonoro_test.isClicked) {
        if (!word_nonoro_test.wasClicked) {
          // store time of first click
          word_nonoro_test.timesOn.push(word_nonoro_test.clock.getTime());
          // store time clicked until
          word_nonoro_test.timesOff.push(word_nonoro_test.clock.getTime());
        } else {
          // update time clicked until;
          word_nonoro_test.timesOff[word_nonoro_test.timesOff.length - 1] = word_nonoro_test.clock.getTime();
        }
        if (!word_nonoro_test.wasClicked) {
          
        }
        // if word_nonoro_test is still clicked next frame, it is not a new click
        word_nonoro_test.wasClicked = true;
      } else {
        // if word_nonoro_test is clicked next frame, it is a new click
        word_nonoro_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_nonoro_test hasn't started / has finished
      word_nonoro_test.clock.reset();
      // if word_nonoro_test is clicked next frame, it is a new click
      word_nonoro_test.wasClicked = false;
    }
    
    // *word_purpun_test* updates
    if (t >= 0.0 && word_purpun_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_purpun_test.tStart = t;  // (not accounting for frame time here)
      word_purpun_test.frameNStart = frameN;  // exact frame index
      
      word_purpun_test.setAutoDraw(true);
    }
    
    
    // if word_purpun_test is active this frame...
    if (word_purpun_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_purpun_test.status === PsychoJS.Status.STARTED) {
      // check whether word_purpun_test has been pressed
      if (word_purpun_test.isClicked) {
        if (!word_purpun_test.wasClicked) {
          // store time of first click
          word_purpun_test.timesOn.push(word_purpun_test.clock.getTime());
          // store time clicked until
          word_purpun_test.timesOff.push(word_purpun_test.clock.getTime());
        } else {
          // update time clicked until;
          word_purpun_test.timesOff[word_purpun_test.timesOff.length - 1] = word_purpun_test.clock.getTime();
        }
        if (!word_purpun_test.wasClicked) {
          
        }
        // if word_purpun_test is still clicked next frame, it is not a new click
        word_purpun_test.wasClicked = true;
      } else {
        // if word_purpun_test is clicked next frame, it is a new click
        word_purpun_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_purpun_test hasn't started / has finished
      word_purpun_test.clock.reset();
      // if word_purpun_test is clicked next frame, it is a new click
      word_purpun_test.wasClicked = false;
    }
    
    // *word_oran_test* updates
    if (t >= 0.0 && word_oran_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_oran_test.tStart = t;  // (not accounting for frame time here)
      word_oran_test.frameNStart = frameN;  // exact frame index
      
      word_oran_test.setAutoDraw(true);
    }
    
    
    // if word_oran_test is active this frame...
    if (word_oran_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_oran_test.status === PsychoJS.Status.STARTED) {
      // check whether word_oran_test has been pressed
      if (word_oran_test.isClicked) {
        if (!word_oran_test.wasClicked) {
          // store time of first click
          word_oran_test.timesOn.push(word_oran_test.clock.getTime());
          // store time clicked until
          word_oran_test.timesOff.push(word_oran_test.clock.getTime());
        } else {
          // update time clicked until;
          word_oran_test.timesOff[word_oran_test.timesOff.length - 1] = word_oran_test.clock.getTime();
        }
        if (!word_oran_test.wasClicked) {
          
        }
        // if word_oran_test is still clicked next frame, it is not a new click
        word_oran_test.wasClicked = true;
      } else {
        // if word_oran_test is clicked next frame, it is a new click
        word_oran_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_oran_test hasn't started / has finished
      word_oran_test.clock.reset();
      // if word_oran_test is clicked next frame, it is a new click
      word_oran_test.wasClicked = false;
    }
    
    // *word_muvu_test* updates
    if (t >= 0.0 && word_muvu_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      word_muvu_test.tStart = t;  // (not accounting for frame time here)
      word_muvu_test.frameNStart = frameN;  // exact frame index
      
      word_muvu_test.setAutoDraw(true);
    }
    
    
    // if word_muvu_test is active this frame...
    if (word_muvu_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (word_muvu_test.status === PsychoJS.Status.STARTED) {
      // check whether word_muvu_test has been pressed
      if (word_muvu_test.isClicked) {
        if (!word_muvu_test.wasClicked) {
          // store time of first click
          word_muvu_test.timesOn.push(word_muvu_test.clock.getTime());
          // store time clicked until
          word_muvu_test.timesOff.push(word_muvu_test.clock.getTime());
        } else {
          // update time clicked until;
          word_muvu_test.timesOff[word_muvu_test.timesOff.length - 1] = word_muvu_test.clock.getTime();
        }
        if (!word_muvu_test.wasClicked) {
          
        }
        // if word_muvu_test is still clicked next frame, it is not a new click
        word_muvu_test.wasClicked = true;
      } else {
        // if word_muvu_test is clicked next frame, it is a new click
        word_muvu_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if word_muvu_test hasn't started / has finished
      word_muvu_test.clock.reset();
      // if word_muvu_test is clicked next frame, it is a new click
      word_muvu_test.wasClicked = false;
    }
    
    // *undo_build_test* updates
    if (t >= 0.0 && undo_build_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      undo_build_test.tStart = t;  // (not accounting for frame time here)
      undo_build_test.frameNStart = frameN;  // exact frame index
      
      undo_build_test.setAutoDraw(true);
    }
    
    
    // if undo_build_test is active this frame...
    if (undo_build_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (undo_build_test.status === PsychoJS.Status.STARTED) {
      // check whether undo_build_test has been pressed
      if (undo_build_test.isClicked) {
        if (!undo_build_test.wasClicked) {
          // store time of first click
          undo_build_test.timesOn.push(undo_build_test.clock.getTime());
          // store time clicked until
          undo_build_test.timesOff.push(undo_build_test.clock.getTime());
        } else {
          // update time clicked until;
          undo_build_test.timesOff[undo_build_test.timesOff.length - 1] = undo_build_test.clock.getTime();
        }
        if (!undo_build_test.wasClicked) {
          
        }
        // if undo_build_test is still clicked next frame, it is not a new click
        undo_build_test.wasClicked = true;
      } else {
        // if undo_build_test is clicked next frame, it is a new click
        undo_build_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if undo_build_test hasn't started / has finished
      undo_build_test.clock.reset();
      // if undo_build_test is clicked next frame, it is a new click
      undo_build_test.wasClicked = false;
    }
    
    // *clear_build_test* updates
    if (t >= 0.0 && clear_build_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      clear_build_test.tStart = t;  // (not accounting for frame time here)
      clear_build_test.frameNStart = frameN;  // exact frame index
      
      clear_build_test.setAutoDraw(true);
    }
    
    
    // if clear_build_test is active this frame...
    if (clear_build_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (clear_build_test.status === PsychoJS.Status.STARTED) {
      // check whether clear_build_test has been pressed
      if (clear_build_test.isClicked) {
        if (!clear_build_test.wasClicked) {
          // store time of first click
          clear_build_test.timesOn.push(clear_build_test.clock.getTime());
          // store time clicked until
          clear_build_test.timesOff.push(clear_build_test.clock.getTime());
        } else {
          // update time clicked until;
          clear_build_test.timesOff[clear_build_test.timesOff.length - 1] = clear_build_test.clock.getTime();
        }
        if (!clear_build_test.wasClicked) {
          
        }
        // if clear_build_test is still clicked next frame, it is not a new click
        clear_build_test.wasClicked = true;
      } else {
        // if clear_build_test is clicked next frame, it is a new click
        clear_build_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if clear_build_test hasn't started / has finished
      clear_build_test.clock.reset();
      // if clear_build_test is clicked next frame, it is a new click
      clear_build_test.wasClicked = false;
    }
    
    // *submit_build_test* updates
    if (t >= 0.0 && submit_build_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      submit_build_test.tStart = t;  // (not accounting for frame time here)
      submit_build_test.frameNStart = frameN;  // exact frame index
      
      submit_build_test.setAutoDraw(true);
    }
    
    
    // if submit_build_test is active this frame...
    if (submit_build_test.status === PsychoJS.Status.STARTED) {
    }
    
    if (submit_build_test.status === PsychoJS.Status.STARTED) {
      // check whether submit_build_test has been pressed
      if (submit_build_test.isClicked) {
        if (!submit_build_test.wasClicked) {
          // store time of first click
          submit_build_test.timesOn.push(submit_build_test.clock.getTime());
          // store time clicked until
          submit_build_test.timesOff.push(submit_build_test.clock.getTime());
        } else {
          // update time clicked until;
          submit_build_test.timesOff[submit_build_test.timesOff.length - 1] = submit_build_test.clock.getTime();
        }
        if (!submit_build_test.wasClicked) {
          
        }
        // if submit_build_test is still clicked next frame, it is not a new click
        submit_build_test.wasClicked = true;
      } else {
        // if submit_build_test is clicked next frame, it is a new click
        submit_build_test.wasClicked = false;
      }
    } else {
      // keep clock at 0 if submit_build_test hasn't started / has finished
      submit_build_test.clock.reset();
      // if submit_build_test is clicked next frame, it is a new click
      submit_build_test.wasClicked = false;
    }
    
    // *build_warningmessage_text* updates
    if (t >= 0.0 && build_warningmessage_text.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      build_warningmessage_text.setText(build_message, false);
      // keep track of start time/frame for later
      build_warningmessage_text.tStart = t;  // (not accounting for frame time here)
      build_warningmessage_text.frameNStart = frameN;  // exact frame index
      
      build_warningmessage_text.setAutoDraw(true);
    }
    
    
    // if build_warningmessage_text is active this frame...
    if (build_warningmessage_text.status === PsychoJS.Status.STARTED) {
      // update params
      build_warningmessage_text.setText(build_message, false);
    }
    
    // Run 'Each Frame' code from build_logic_test
    // Add every newly clicked word.
    for (var i = 0; i < word_buttons.length; i++) {
        var button = word_buttons[i][0];
        var word = word_buttons[i][1];
    
        while (button.numClicks > last_word_clicks[i]) {
            selected_words.push(word);
            last_word_clicks[i] += 1;
        }
    }
    
    // Remove the most recently selected word.
    while (undo_build_test.numClicks > last_undo_clicks) {
        if (selected_words.length > 0) {
            selected_words.pop();
        }
    
        last_undo_clicks += 1;
        build_message = "";
    }
    
    // Remove all selected words.
    while (clear_build_test.numClicks > last_clear_clicks) {
        selected_words = [];
        last_clear_clicks += 1;
        build_message = "";
    }
    
    // Update the sentence displayed on screen.
    built_sentence = selected_words.join(" ");
    
    // Finish the routine when Submit is clicked.
    while (submit_build_test.numClicks > last_submit_clicks) {
        last_submit_clicks += 1;
    
        if (selected_words.length > 0) {
            build_message = "";
            continueRoutine = false;
        } else {
            build_message = "Please select at least one word.";
        }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    sentenceBuildRoutine_TestComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function sentenceBuildRoutine_TestRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'sentenceBuildRoutine_Test' ---
    sentenceBuildRoutine_TestComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('sentenceBuildRoutine_Test.stopped', globalClock.getTime());
    mp4_build_test.stop();  // ensure movie has stopped at end of Routine
    psychoJS.experiment.addData('word_spickle_test.numClicks', word_spickle_test.numClicks);
    psychoJS.experiment.addData('word_spickle_test.timesOn', word_spickle_test.timesOn);
    psychoJS.experiment.addData('word_spickle_test.timesOff', word_spickle_test.timesOff);
    psychoJS.experiment.addData('word_smoodle_test.numClicks', word_smoodle_test.numClicks);
    psychoJS.experiment.addData('word_smoodle_test.timesOn', word_smoodle_test.timesOn);
    psychoJS.experiment.addData('word_smoodle_test.timesOff', word_smoodle_test.timesOff);
    psychoJS.experiment.addData('word_impo_test.numClicks', word_impo_test.numClicks);
    psychoJS.experiment.addData('word_impo_test.timesOn', word_impo_test.timesOn);
    psychoJS.experiment.addData('word_impo_test.timesOff', word_impo_test.timesOff);
    psychoJS.experiment.addData('word_ulpa_test.numClicks', word_ulpa_test.numClicks);
    psychoJS.experiment.addData('word_ulpa_test.timesOn', word_ulpa_test.timesOn);
    psychoJS.experiment.addData('word_ulpa_test.timesOff', word_ulpa_test.timesOff);
    psychoJS.experiment.addData('word_brank_test.numClicks', word_brank_test.numClicks);
    psychoJS.experiment.addData('word_brank_test.timesOn', word_brank_test.timesOn);
    psychoJS.experiment.addData('word_brank_test.timesOff', word_brank_test.timesOff);
    psychoJS.experiment.addData('word_nibrank_test.numClicks', word_nibrank_test.numClicks);
    psychoJS.experiment.addData('word_nibrank_test.timesOn', word_nibrank_test.timesOn);
    psychoJS.experiment.addData('word_nibrank_test.timesOff', word_nibrank_test.timesOff);
    psychoJS.experiment.addData('word_swoot_test.numClicks', word_swoot_test.numClicks);
    psychoJS.experiment.addData('word_swoot_test.timesOn', word_swoot_test.timesOn);
    psychoJS.experiment.addData('word_swoot_test.timesOff', word_swoot_test.timesOff);
    psychoJS.experiment.addData('word_strat_test.numClicks', word_strat_test.numClicks);
    psychoJS.experiment.addData('word_strat_test.timesOn', word_strat_test.timesOn);
    psychoJS.experiment.addData('word_strat_test.timesOff', word_strat_test.timesOff);
    psychoJS.experiment.addData('word_roroto_test.numClicks', word_roroto_test.numClicks);
    psychoJS.experiment.addData('word_roroto_test.timesOn', word_roroto_test.timesOn);
    psychoJS.experiment.addData('word_roroto_test.timesOff', word_roroto_test.timesOff);
    psychoJS.experiment.addData('word_nonoro_test.numClicks', word_nonoro_test.numClicks);
    psychoJS.experiment.addData('word_nonoro_test.timesOn', word_nonoro_test.timesOn);
    psychoJS.experiment.addData('word_nonoro_test.timesOff', word_nonoro_test.timesOff);
    psychoJS.experiment.addData('word_purpun_test.numClicks', word_purpun_test.numClicks);
    psychoJS.experiment.addData('word_purpun_test.timesOn', word_purpun_test.timesOn);
    psychoJS.experiment.addData('word_purpun_test.timesOff', word_purpun_test.timesOff);
    psychoJS.experiment.addData('word_oran_test.numClicks', word_oran_test.numClicks);
    psychoJS.experiment.addData('word_oran_test.timesOn', word_oran_test.timesOn);
    psychoJS.experiment.addData('word_oran_test.timesOff', word_oran_test.timesOff);
    psychoJS.experiment.addData('word_muvu_test.numClicks', word_muvu_test.numClicks);
    psychoJS.experiment.addData('word_muvu_test.timesOn', word_muvu_test.timesOn);
    psychoJS.experiment.addData('word_muvu_test.timesOff', word_muvu_test.timesOff);
    psychoJS.experiment.addData('undo_build_test.numClicks', undo_build_test.numClicks);
    psychoJS.experiment.addData('undo_build_test.timesOn', undo_build_test.timesOn);
    psychoJS.experiment.addData('undo_build_test.timesOff', undo_build_test.timesOff);
    psychoJS.experiment.addData('clear_build_test.numClicks', clear_build_test.numClicks);
    psychoJS.experiment.addData('clear_build_test.timesOn', clear_build_test.timesOn);
    psychoJS.experiment.addData('clear_build_test.timesOff', clear_build_test.timesOff);
    psychoJS.experiment.addData('submit_build_test.numClicks', submit_build_test.numClicks);
    psychoJS.experiment.addData('submit_build_test.timesOn', submit_build_test.timesOn);
    psychoJS.experiment.addData('submit_build_test.timesOff', submit_build_test.timesOff);
    // Run 'End Routine' code from build_logic_test
    if ((trial_type === "build")) {
        psychoJS.experiment.addData("built_sentence", built_sentence);
        psychoJS.experiment.addData("build_word_count", selected_words.length);
    }
    
    // the Routine "sentenceBuildRoutine_Test" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var socialQs;
var socialQsClock;
function socialQsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'socialQs' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    //--- Starting Routine 'socialQs' ---
    socialQs = new visual.Survey({
        win: psychoJS.window,
        name: 'socialQs',
        model: 'survey_f7291667-0c2a-430c-905c-2b66c8edc1df.json',
    });
    socialQsClock = new util.Clock();
    socialQs.setVariables(expInfo, []);
    socialQs.setAutoDraw(true);
    socialQs.status = PsychoJS.Status.STARTED;
    socialQs.isFinished = false;
    socialQs.tStart = t;  // (not accounting for frame time here)
    socialQs.frameNStart = frameN;  // exact frame index
    return Scheduler.Event.NEXT;
  }
}


function socialQsRoutineEachFrame() {
  return async function () {
    t = socialQsClock.getTime();
    frameN = frameN + 1;  // number of completed frames (so 0 is the first frame)
    // if socialQs is completed, move on
    if (socialQs.isFinished) {
      socialQs.setAutoDraw(false);
      socialQs.status = PsychoJS.Status.FINISHED;
      // survey routines are not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      return Scheduler.Event.NEXT;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    return Scheduler.Event.FLIP_REPEAT;
  }
}


function socialQsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'socialQs' ---
    // get data from socialQs
    const socialQsResponse =  socialQs.getResponse();
    function addRecursively(resp, name) {
        if (resp.constructor === Object) {
            // if resp is an object, add each part as a column
            for (let subquestion in resp) {
                addRecursively(resp[subquestion], `${name}.${subquestion}`);
            }
        } else {
            psychoJS.experiment.addData(name, resp);
        }
    }
    // recursively add survey responses
    addRecursively(socialQsResponse, 'socialQs');
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var debrief;
var debriefClock;
function debriefRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'debrief' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    //--- Starting Routine 'debrief' ---
    debrief = new visual.Survey({
        win: psychoJS.window,
        name: 'debrief',
        model: 'survey_b5ab1e52-46c4-40a0-ac3e-c74d34b65587.json',
    });
    debriefClock = new util.Clock();
    debrief.setVariables(expInfo, []);
    debrief.setAutoDraw(true);
    debrief.status = PsychoJS.Status.STARTED;
    debrief.isFinished = false;
    debrief.tStart = t;  // (not accounting for frame time here)
    debrief.frameNStart = frameN;  // exact frame index
    return Scheduler.Event.NEXT;
  }
}


function debriefRoutineEachFrame() {
  return async function () {
    t = debriefClock.getTime();
    frameN = frameN + 1;  // number of completed frames (so 0 is the first frame)
    // if debrief is completed, move on
    if (debrief.isFinished) {
      debrief.setAutoDraw(false);
      debrief.status = PsychoJS.Status.FINISHED;
      // survey routines are not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      return Scheduler.Event.NEXT;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    return Scheduler.Event.FLIP_REPEAT;
  }
}


function debriefRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'debrief' ---
    // get data from debrief
    const debriefResponse =  debrief.getResponse();
    function addRecursively(resp, name) {
        if (resp.constructor === Object) {
            // if resp is an object, add each part as a column
            for (let subquestion in resp) {
                addRecursively(resp[subquestion], `${name}.${subquestion}`);
            }
        } else {
            psychoJS.experiment.addData(name, resp);
        }
    }
    // recursively add survey responses
    addRecursively(debriefResponse, 'debrief');
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
