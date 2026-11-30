#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
This experiment was created using PsychoPy3 Experiment Builder (v2026.1.3),
    on Sat 14 Nov 03:34:49 2026
If you publish work using this script the most relevant publication is:

    Peirce J, Gray JR, Simpson S, MacAskill M, Höchenberger R, Sogo H, Kastman E, Lindeløv JK. (2019) 
        PsychoPy2: Experiments in behavior made easy Behav Res 51: 195. 
        https://doi.org/10.3758/s13428-018-01193-y

"""

# --- Import packages ---
from psychopy import locale_setup
from psychopy import prefs
from psychopy import plugins
plugins.activatePlugins()
from psychopy import sound, gui, visual, core, data, event, logging, clock, colors, layout, hardware
from psychopy.tools import environmenttools
from psychopy.constants import (
    NOT_STARTED, STARTED, PLAYING, PAUSED, STOPPED, STOPPING, FINISHED, PRESSED, 
    RELEASED, FOREVER, priority
)

import numpy as np  # whole numpy lib is available, prepend 'np.'
from numpy import (sin, cos, tan, log, log10, pi, average,
                   sqrt, std, deg2rad, rad2deg, linspace, asarray)
from numpy.random import random, randint, normal, shuffle, choice as randchoice
import os  # handy system and path functions
import sys  # to get file system encoding

from psychopy.hardware import keyboard

# --- Setup global variables (available in all functions) ---
# create a device manager to handle hardware (keyboards, mice, mirophones, speakers, etc.)
deviceManager = hardware.DeviceManager()
# ensure that relative paths start from the same directory as this script
_thisDir = os.path.dirname(os.path.abspath(__file__))
# store info about the experiment session
psychopyVersion = '2026.1.3'
expName = 'Welcome_to_1211_BRIDGE1'  # from the Builder filename that created this script
expVersion = ''
# a list of functions to run when the experiment ends (starts off blank)
runAtExit = []
# information about this experiment
expInfo = {
    'participant|hid': f"{randint(0, 999999):06.0f}",
    'session|hid': '001',
    'date|hid': data.getDateStr(),
    'expName|hid': expName,
    'expVersion|hid': expVersion,
    'psychopyVersion|hid': psychopyVersion,
}

# --- Define some variables which will change depending on pilot mode ---
'''
To run in pilot mode, either use the run/pilot toggle in Builder, Coder and Runner, 
or run the experiment with `--pilot` as an argument. To change what pilot 
#mode does, check out the 'Pilot mode' tab in preferences.
'''
# work out from system args whether we are running in pilot mode
PILOTING = core.setPilotModeFromArgs()
# start off with values from experiment settings
_fullScr = True
_winSize = (1024, 768)
# if in pilot mode, apply overrides according to preferences
if PILOTING:
    # force windowed mode
    if prefs.piloting['forceWindowed']:
        _fullScr = False
        # set window size
        _winSize = prefs.piloting['forcedWindowSize']

def showExpInfoDlg(expInfo):
    """
    Show participant info dialog.
    Parameters
    ==========
    expInfo : dict
        Information about this experiment.
    
    Returns
    ==========
    dict
        Information about this experiment.
    """
    # show participant info dialog
    dlg = gui.DlgFromDict(
        dictionary=expInfo, sortKeys=False, title=expName, alwaysOnTop=True
    )
    if dlg.OK == False:
        core.quit()  # user pressed cancel
    # return expInfo
    return expInfo


def setupData(expInfo, dataDir=None):
    """
    Make an ExperimentHandler to handle trials and saving.
    
    Parameters
    ==========
    expInfo : dict
        Information about this experiment, created by the `setupExpInfo` function.
    dataDir : Path, str or None
        Folder to save the data to, leave as None to create a folder in the current directory.    
    Returns
    ==========
    psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    """
    # remove dialog-specific syntax from expInfo
    for key, val in expInfo.copy().items():
        newKey, _ = data.utils.parsePipeSyntax(key)
        expInfo[newKey] = expInfo.pop(key)
    
    # data file name stem = absolute path + name; later add .psyexp, .csv, .log, etc
    if dataDir is None:
        dataDir = _thisDir
    filename = u'data/%s_%s_%s' % (expInfo['participant'], expName, expInfo['date'])
    # make sure filename is relative to dataDir
    if os.path.isabs(filename):
        dataDir = os.path.commonprefix([dataDir, filename])
        filename = os.path.relpath(filename, dataDir)
    
    # an ExperimentHandler isn't essential but helps with data saving
    thisExp = data.ExperimentHandler(
        name=expName, version=expVersion,
        extraInfo=expInfo, runtimeInfo=None,
        originPath='/Users/user/Desktop/12_BRIDGE1_11/12_BRIDGE1_11_lastrun.py',
        savePickle=True, saveWideText=True,
        dataFileName=dataDir + os.sep + filename, sortColumns='time'
    )
    # store pilot mode in data file
    thisExp.addData('piloting', PILOTING, priority=priority.LOW)
    thisExp.setPriority('thisRow.t', priority.CRITICAL)
    thisExp.setPriority('expName', priority.LOW)
    # return experiment handler
    return thisExp


def setupLogging(filename):
    """
    Setup a log file and tell it what level to log at.
    
    Parameters
    ==========
    filename : str or pathlib.Path
        Filename to save log file and data files as, doesn't need an extension.
    
    Returns
    ==========
    psychopy.logging.LogFile
        Text stream to receive inputs from the logging system.
    """
    # set how much information should be printed to the console / app
    if PILOTING:
        logging.console.setLevel(
            prefs.piloting['pilotConsoleLoggingLevel']
        )
    else:
        logging.console.setLevel('warning')
    # save a log file for detail verbose info
    logFile = logging.LogFile(filename+'.log')
    if PILOTING:
        logFile.setLevel(
            prefs.piloting['pilotLoggingLevel']
        )
    else:
        logFile.setLevel(
            logging.getLevel('info')
        )
    
    return logFile


def setupWindow(expInfo=None, win=None):
    """
    Setup the Window
    
    Parameters
    ==========
    expInfo : dict
        Information about this experiment, created by the `setupExpInfo` function.
    win : psychopy.visual.Window
        Window to setup - leave as None to create a new window.
    
    Returns
    ==========
    psychopy.visual.Window
        Window in which to run this experiment.
    """
    if PILOTING:
        logging.debug('Fullscreen settings ignored as running in pilot mode.')
    
    if win is None:
        # if not given a window to setup, make one
        win = visual.Window(
            size=_winSize, fullscr=_fullScr, screen=0,
            winType='pyglet', allowGUI=True, allowStencil=False,
            monitor='testMonitor', color='white', colorSpace='rgb',
            backgroundImage='', backgroundFit='none',
            blendMode='avg', useFBO=True,
            units='height',
            checkTiming=False  # we're going to do this ourselves in a moment
        )
    else:
        # if we have a window, just set the attributes which are safe to set
        win.color = 'white'
        win.colorSpace = 'rgb'
        win.backgroundImage = ''
        win.backgroundFit = 'none'
        win.units = 'height'
    if expInfo is not None:
        # get/measure frame rate if not already in expInfo
        if win._monitorFrameRate is None:
            win._monitorFrameRate = win.getActualFrameRate(infoMsg='Attempting to measure frame rate of screen, please wait...')
        expInfo['frameRate'] = win._monitorFrameRate
    win.hideMessage()
    if PILOTING:
        # show a visual indicator if we're in piloting mode
        if prefs.piloting['showPilotingIndicator']:
            win.showPilotingIndicator()
        # always show the mouse in piloting mode
        if prefs.piloting['forceMouseVisible']:
            win.mouseVisible = True
    
    return win


def setupDevices(expInfo, thisExp, win):
    """
    Setup whatever devices are available (mouse, keyboard, speaker, eyetracker, etc.) and add them to 
    the device manager (deviceManager)
    
    Parameters
    ==========
    expInfo : dict
        Information about this experiment, created by the `setupExpInfo` function.
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    win : psychopy.visual.Window
        Window in which to run this experiment.
    Returns
    ==========
    bool
        True if completed successfully.
    """
    # --- Setup input devices ---
    ioConfig = {}
    ioSession = ioServer = eyetracker = None
    
    # store ioServer object in the device manager
    deviceManager.ioServer = ioServer
    
    # create a default keyboard (e.g. to check for escape)
    if deviceManager.getDevice('defaultKeyboard') is None:
        deviceManager.addDevice(
            deviceClass='keyboard', deviceName='defaultKeyboard', backend='ptb'
        )
    # return True if completed successfully
    return True

def pauseExperiment(thisExp, win=None, timers=[], currentRoutine=None):
    """
    Pause this experiment, preventing the flow from advancing to the next routine until resumed.
    
    Parameters
    ==========
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    win : psychopy.visual.Window
        Window for this experiment.
    timers : list, tuple
        List of timers to reset once pausing is finished.
    currentRoutine : psychopy.data.Routine
        Current Routine we are in at time of pausing, if any. This object tells PsychoPy what Components to pause/play/dispatch.
    """
    # if we are not paused, do nothing
    if thisExp.status != PAUSED:
        return
    
    # start a timer to figure out how long we're paused for
    pauseTimer = core.Clock()
    # pause any playback components
    if currentRoutine is not None:
        for comp in currentRoutine.getPlaybackComponents():
            comp.pause()
    # make sure we have a keyboard
    defaultKeyboard = deviceManager.getDevice('defaultKeyboard')
    if defaultKeyboard is None:
        defaultKeyboard = deviceManager.addKeyboard(
            deviceClass='keyboard',
            deviceName='defaultKeyboard',
            backend='PsychToolbox',
        )
    # run a while loop while we wait to unpause
    while thisExp.status == PAUSED:
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=['escape']):
            endExperiment(thisExp, win=win)
        # dispatch messages on response components
        if currentRoutine is not None:
            for comp in currentRoutine.getDispatchComponents():
                comp.device.dispatchMessages()
        # sleep 1ms so other threads can execute
        clock.time.sleep(0.001)
    # if stop was requested while paused, quit
    if thisExp.status == FINISHED:
        endExperiment(thisExp, win=win)
    # resume any playback components
    if currentRoutine is not None:
        for comp in currentRoutine.getPlaybackComponents():
            comp.play()
    # reset any timers
    for timer in timers:
        timer.addTime(-pauseTimer.getTime())


def run(expInfo, thisExp, win, globalClock=None, thisSession=None):
    """
    Run the experiment flow.
    
    Parameters
    ==========
    expInfo : dict
        Information about this experiment, created by the `setupExpInfo` function.
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    psychopy.visual.Window
        Window in which to run this experiment.
    globalClock : psychopy.core.clock.Clock or None
        Clock to get global time from - supply None to make a new one.
    thisSession : psychopy.session.Session or None
        Handle of the Session object this experiment is being run from, if any.
    """
    # mark experiment as started
    thisExp.status = STARTED
    # update experiment info
    expInfo['date'] = data.getDateStr()
    expInfo['expName'] = expName
    expInfo['expVersion'] = expVersion
    expInfo['psychopyVersion'] = psychopyVersion
    # make sure window is set to foreground to prevent losing focus
    win.winHandle.activate()
    # make sure variables created by exec are available globally
    exec = environmenttools.setExecEnvironment(globals())
    # get device handles from dict of input devices
    ioServer = deviceManager.ioServer
    # get/create a default keyboard (e.g. to check for escape)
    defaultKeyboard = deviceManager.getDevice('defaultKeyboard')
    if defaultKeyboard is None:
        deviceManager.addDevice(
            deviceClass='keyboard', deviceName='defaultKeyboard', backend='PsychToolbox'
        )
    eyetracker = deviceManager.getDevice('eyetracker')
    # make sure we're running in the directory for this experiment
    os.chdir(_thisDir)
    # get filename from ExperimentHandler for convenience
    filename = thisExp.dataFileName
    frameTolerance = 0.001  # how close to onset before 'same' frame
    endExpNow = False  # flag for 'escape' or other condition => quit the exp
    # get frame duration from frame rate in expInfo
    if 'frameRate' in expInfo and expInfo['frameRate'] is not None:
        frameDur = 1.0 / round(expInfo['frameRate'])
    else:
        frameDur = 1.0 / 60.0  # could not measure, so guess
    
    # Start Code - component code to be run after the window creation
    
    # --- Initialize components for Routine "prewelcome" ---
    prewelcome_text = visual.TextStim(win=win, name='prewelcome_text',
        text='Welcome!\n\nIn this study you will learn an alien language and be tested on your knowledge of it.\n\nPlease click “Continue” when you’re ready.',
        font='Arial',
        pos=(0, 0.02), draggable=False, height=0.032, wrapWidth=1.25, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    continue_prewelcome = visual.ButtonStim(win, 
        text='Continue', font='Arial',
        pos=(0, -0.37),
        letterHeight=0.028,
        size=(0.24, 0.08), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='continue_prewelcome',
        depth=-1
    )
    continue_prewelcome.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "welcome_and_instructions" ---
    welcome_text = visual.TextStim(win=win, name='welcome_text',
        text='Welcome! Thank you for joining us.\n\nYou are here because we have made contact with alien life, and you have been selected to represent Earth in meetings with them. Congratulations on this prestigious appointment!\n\nIn order to fulfil your mission, however, you will need to learn the language of these aliens. We are going to start that learning process today.',
        font='Arial',
        pos=(0, 0.02), draggable=False, height=0.032, wrapWidth=1.25, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    continue_welcome = visual.ButtonStim(win, 
        text='Continue', font='Arial',
        pos=(0, -0.37),
        letterHeight=0.028,
        size=(0.24, 0.08), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='continue_welcome',
        depth=-1
    )
    continue_welcome.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "instructions2" ---
    welcome_text_2 = visual.TextStim(win=win, name='welcome_text_2',
        text='Please pay close attention to the learning app to figure out how the language works! For some screens you will be shown a scene and a sentence to go with it. In others you will be asked to choose which sentence goes with which scene to test your knowledge, or asked whether a sentence matches the scene shown. Finally you will be asked to produce sentences of your own.\n\nPlease do NOT take any notes. It is important to learn through observation; and you will not be able to carry notes with you on your mission.',
        font='Arial',
        pos=(0, 0.02), draggable=False, height=0.032, wrapWidth=1.25, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    continue_welcome_2 = visual.ButtonStim(win, 
        text='Continue', font='Arial',
        pos=(0, -0.37),
        letterHeight=0.028,
        size=(0.24, 0.08), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='continue_welcome_2',
        depth=-1
    )
    continue_welcome_2.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "select_order" ---
    # Run 'Begin Experiment' code from select_order_files
    import random
    
    # Randomly assign one of 10 orders.
    order_number = random.randint(1, 8)
    
    # Randomly assign the between-participant condition.
    condition = random.choice(["high", "low"])
    
    # Store the assignment in the data.
    assignment = f"Order{order_number}_{condition}"
    
    expInfo["order"] = order_number
    expInfo["condition"] = condition
    expInfo["assignment"] = assignment
    
    # Select the three files belonging to the same assignment.
    phase1_conditions = (
        f"conditions/BC1_Order{order_number}Phase1_{condition}.csv"
    )
    
    phase2_conditions = (
        f"conditions/BC1_Order{order_number}Phase2_{condition}.csv"
    )
    
    phase3_conditions = (
        f"conditions/BC1_Order{order_number}Phase3_{condition}.csv"
    )
    
    # --- Initialize components for Routine "instructions_vocab" ---
    instructions_text_p1_2 = visual.TextStim(win=win, name='instructions_text_p1_2',
        text='First you will learn a few words from the language.\n\nOn each screen, look carefully at the picture and the word shown beneath it. Click “Next” when you are ready to continue.\n\nAfterwards, you will complete a short quiz in which you select the word that matches each picture.\n\nPlease try to remember each word. Click “Start” when you are ready.',
        font='Arial',
        pos=(0, 0.02), draggable=False, height=0.032, wrapWidth=1.25, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    start_exposure_p1_2 = visual.ButtonStim(win, 
        text='Start', font='Arial',
        pos=(0, -0.37),
        letterHeight=0.028,
        size=(0.24, 0.08), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='start_exposure_p1_2',
        depth=-1
    )
    start_exposure_p1_2.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "vocab_teaching" ---
    vocab_teaching_image = visual.ImageStim(
        win=win,
        name='vocab_teaching_image', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0, 0.1), draggable=False, size=(1, 0.65),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=0.0)
    vocab_teaching_word = visual.TextStim(win=win, name='vocab_teaching_word',
        text='',
        font='Arial',
        pos=(0, -0.32), draggable=False, height=0.075, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-1.0);
    vocab_next_button = visual.ButtonStim(win, 
        text='Next', font='Arial',
        pos=(0.45, -0.43),
        letterHeight=0.035,
        size=(0.25, 0.10), 
        ori=0.0
        ,borderWidth=0.0,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=None,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='vocab_next_button',
        depth=-2
    )
    vocab_next_button.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "vocab_quiz" ---
    vocab_quiz_image = visual.ImageStim(
        win=win,
        name='vocab_quiz_image', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0, 0.22), draggable=False, size=(0.65, 0.43),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=0.0)
    vocab_quiz_prompt = visual.TextStim(win=win, name='vocab_quiz_prompt',
        text='Which word matches this picture?',
        font='Arial',
        pos=(0, -0.03), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-1.0);
    quiz_spickle = visual.ButtonStim(win, 
        text='spickle', font='Arial',
        pos=(-0.15, -0.16),
        letterHeight=0.025,
        size=(0.25, 0.08), 
        ori=0.0
        ,borderWidth=0.0,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=None,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='quiz_spickle',
        depth=-2
    )
    quiz_spickle.buttonClock = core.Clock()
    quiz_smoodle = visual.ButtonStim(win, 
        text='smoodle', font='Arial',
        pos=(0.15, -0.16),
        letterHeight=0.025,
        size=(0.25, 0.08), 
        ori=0.0
        ,borderWidth=0.0,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=None,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='quiz_smoodle',
        depth=-3
    )
    quiz_smoodle.buttonClock = core.Clock()
    quiz_purpun = visual.ButtonStim(win, 
        text='purpun', font='Arial',
        pos=(-0.15, -0.29),
        letterHeight=0.025,
        size=(0.25, 0.08), 
        ori=0.0
        ,borderWidth=0.0,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=None,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='quiz_purpun',
        depth=-4
    )
    quiz_purpun.buttonClock = core.Clock()
    quiz_oran = visual.ButtonStim(win, 
        text='oran', font='Arial',
        pos=(0.15, -0.29),
        letterHeight=0.025,
        size=(0.25, 0.08), 
        ori=0.0
        ,borderWidth=0.0,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=None,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='quiz_oran',
        depth=-5
    )
    quiz_oran.buttonClock = core.Clock()
    vocab_quiz_feedback = visual.TextStim(win=win, name='vocab_quiz_feedback',
        text='',
        font='Arial',
        pos=(0, -0.43), draggable=False, height=0.035, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-6.0);
    
    # --- Initialize components for Routine "instructions_exposure" ---
    instructions_text_p1 = visual.TextStim(win=win, name='instructions_text_p1',
        text='You will see a series of screens with scenes and sentences that go with them. Pay attention in each case and try to figure out how the language works! On some screens you will be asked to make a choice of which sentence goes best with a scene, or to say whether or not a sentence matches the scene shown.',
        font='Arial',
        pos=(0, 0.02), draggable=False, height=0.032, wrapWidth=1.25, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    start_exposure_p1 = visual.ButtonStim(win, 
        text='Start', font='Arial',
        pos=(0, -0.37),
        letterHeight=0.028,
        size=(0.24, 0.08), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='start_exposure_p1',
        depth=-1
    )
    start_exposure_p1.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "fix_cross" ---
    fixation = visual.TextStim(win=win, name='fixation',
        text='+',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.065, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    # Run 'Begin Experiment' code from reset_participant_response
    participant_response = ""
    feedback_text = ""
    feedback_colour = "#FFFFFF"
    response_is_correct = False
    
    # --- Initialize components for Routine "passiveExposureRoutine" ---
    mp4_passive_p1 = visual.MovieStim(
        win, name='mp4_passive_p1',
        filename=None, movieLib='ffpyplayer',
        loop=True, volume=1.0, noAudio=True,
        pos=(0, 0.18), size=(0.65, 0.40625), units=win.units,
        ori=0.0, anchor='center',opacity=None, contrast=1.0,
        depth=-1
    )
    sentence_passive_p1 = visual.TextStim(win=win, name='sentence_passive_p1',
        text='',
        font='Arial',
        units='height', pos=(0, -0.23), draggable=False, height=0.034, wrapWidth=1.3, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-2.0);
    continue_passive_p1 = visual.ButtonStim(win, 
        text='Continue', font='Arial',
        pos=(0, -0.39),
        letterHeight=0.028,
        size=(0.22, 0.08), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='continue_passive_p1',
        depth=-3
    )
    continue_passive_p1.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "chooseSentenceRoutine_Attention" ---
    mp4_choose_p1 = visual.MovieStim(
        win, name='mp4_choose_p1',
        filename=None, movieLib='ffpyplayer',
        loop=True, volume=1.0, noAudio=True,
        pos=(0, 0.18), size=(0.65, 0.40625), units=win.units,
        ori=0.0, anchor='center',opacity=None, contrast=1.0,
        depth=-1
    )
    choose_prompt_p1 = visual.TextStim(win=win, name='choose_prompt_p1',
        text='Which sentence describes the animation?',
        font='Arial',
        pos=(0, -0.1), draggable=False, height=0.035, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-2.0);
    choose_left_p1 = visual.ButtonStim(win, 
        text='', font='Arial',
        pos=(-0.3, -0.28),units='height',
        letterHeight=0.028,
        size=(0.55, 0.15), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='choose_left_p1',
        depth=-3
    )
    choose_left_p1.buttonClock = core.Clock()
    choose_right_p1 = visual.ButtonStim(win, 
        text='', font='Arial',
        pos=(0.3, -0.28),units='height',
        letterHeight=0.028,
        size=(0.55, 0.15), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='choose_right_p1',
        depth=-4
    )
    choose_right_p1.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "matchRoutine_Evaluation" ---
    mp4_match_p1 = visual.MovieStim(
        win, name='mp4_match_p1',
        filename=None, movieLib='ffpyplayer',
        loop=True, volume=1.0, noAudio=True,
        pos=(0, 0.18), size=(0.65, 0.40625), units=win.units,
        ori=0.0, anchor='center',opacity=None, contrast=1.0,
        depth=-1
    )
    match_prompt_p1 = visual.TextStim(win=win, name='match_prompt_p1',
        text='Does this sentence describe the animation?',
        font='Arial',
        pos=(0, -0.08), draggable=False, height=0.035, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-2.0);
    sentence_match_p1 = visual.TextStim(win=win, name='sentence_match_p1',
        text='',
        font='Arial',
        pos=(0, -0.23), draggable=False, height=0.035, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-3.0);
    match_yes_p1 = visual.ButtonStim(win, 
        text='Yes', font='Arial',
        pos=(-0.18, -0.36),
        letterHeight=0.028,
        size=(0.25, 0.15), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='match_yes_p1',
        depth=-4
    )
    match_yes_p1.buttonClock = core.Clock()
    match_no_p1 = visual.ButtonStim(win, 
        text='No', font='Arial',
        pos=(0.18, -0.36),
        letterHeight=0.028,
        size=(0.25, 0.15), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='match_no_p1',
        depth=-5
    )
    match_no_p1.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "feedback_exposure" ---
    feedback_message = visual.TextStim(win=win, name='feedback_message',
        text='',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.07, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=1.0, 
        languageStyle='LTR',
        depth=-1.0);
    
    # --- Initialize components for Routine "fix_cross" ---
    fixation = visual.TextStim(win=win, name='fixation',
        text='+',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.065, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    # Run 'Begin Experiment' code from reset_participant_response
    participant_response = ""
    feedback_text = ""
    feedback_colour = "#FFFFFF"
    response_is_correct = False
    
    # --- Initialize components for Routine "passiveExposureRoutine2" ---
    mp4_passive_p2 = visual.MovieStim(
        win, name='mp4_passive_p2',
        filename=None, movieLib='ffpyplayer',
        loop=True, volume=1.0, noAudio=True,
        pos=(0, 0.18), size=(0.65, 0.40625), units=win.units,
        ori=0.0, anchor='center',opacity=None, contrast=1.0,
        depth=-1
    )
    sentence_passive_p2 = visual.TextStim(win=win, name='sentence_passive_p2',
        text='',
        font='Arial',
        units='height', pos=(0, -0.23), draggable=False, height=0.034, wrapWidth=1.3, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-2.0);
    continue_passive_p2 = visual.ButtonStim(win, 
        text='Continue', font='Arial',
        pos=(0, -0.39),
        letterHeight=0.028,
        size=(0.22, 0.08), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='continue_passive_p2',
        depth=-3
    )
    continue_passive_p2.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "chooseSentenceRoutine_Attention2" ---
    mp4_choose_p2 = visual.MovieStim(
        win, name='mp4_choose_p2',
        filename=None, movieLib='ffpyplayer',
        loop=True, volume=1.0, noAudio=True,
        pos=(0, 0.18), size=(0.65, 0.40625), units=win.units,
        ori=0.0, anchor='center',opacity=None, contrast=1.0,
        depth=-1
    )
    choose_prompt_p2 = visual.TextStim(win=win, name='choose_prompt_p2',
        text='Which sentence describes the animation?',
        font='Arial',
        pos=(0, -0.1), draggable=False, height=0.035, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-2.0);
    choose_left_p2 = visual.ButtonStim(win, 
        text='', font='Arial',
        pos=(-0.3, -0.28),units='height',
        letterHeight=0.028,
        size=(0.55, 0.15), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='choose_left_p2',
        depth=-3
    )
    choose_left_p2.buttonClock = core.Clock()
    choose_right_p2 = visual.ButtonStim(win, 
        text='', font='Arial',
        pos=(0.3, -0.28),units='height',
        letterHeight=0.028,
        size=(0.55, 0.15), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='choose_right_p2',
        depth=-4
    )
    choose_right_p2.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "matchRoutine_Evaluation2" ---
    mp4_match_p2 = visual.MovieStim(
        win, name='mp4_match_p2',
        filename=None, movieLib='ffpyplayer',
        loop=True, volume=1.0, noAudio=True,
        pos=(0, 0.18), size=(0.65, 0.40625), units=win.units,
        ori=0.0, anchor='center',opacity=None, contrast=1.0,
        depth=-1
    )
    match_prompt_p2 = visual.TextStim(win=win, name='match_prompt_p2',
        text='Does this sentence describe the animation?',
        font='Arial',
        pos=(0, -0.08), draggable=False, height=0.035, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-2.0);
    sentence_match_p2 = visual.TextStim(win=win, name='sentence_match_p2',
        text='',
        font='Arial',
        pos=(0, -0.23), draggable=False, height=0.035, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-3.0);
    match_yes_p2 = visual.ButtonStim(win, 
        text='Yes', font='Arial',
        pos=(-0.18, -0.36),
        letterHeight=0.028,
        size=(0.25, 0.15), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='match_yes_p2',
        depth=-4
    )
    match_yes_p2.buttonClock = core.Clock()
    match_no_p2 = visual.ButtonStim(win, 
        text='No', font='Arial',
        pos=(0.18, -0.36),
        letterHeight=0.028,
        size=(0.25, 0.15), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='match_no_p2',
        depth=-5
    )
    match_no_p2.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "feedback_exposure" ---
    feedback_message = visual.TextStim(win=win, name='feedback_message',
        text='',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.07, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=1.0, 
        languageStyle='LTR',
        depth=-1.0);
    
    # --- Initialize components for Routine "test_instructions" ---
    instructions_text_p3 = visual.TextStim(win=win, name='instructions_text_p3',
        text='Now it’s time for you to also produce your own sentences! In each case you will be shown a screen and will have buttons to click on to make a sentence. If you want to remove a word from your sentence, just click ‘undo’.\n\nIf you’re not sure, please just try your best!',
        font='Arial',
        pos=(0, 0.02), draggable=False, height=0.032, wrapWidth=1.25, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    start_test_p3 = visual.ButtonStim(win, 
        text='Continue', font='Arial',
        pos=(0, -0.37),
        letterHeight=0.028,
        size=(0.24, 0.08), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='start_test_p3',
        depth=-1
    )
    start_test_p3.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "p3_fix_cross" ---
    fixation_p3 = visual.TextStim(win=win, name='fixation_p3',
        text='+',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.065, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    
    # --- Initialize components for Routine "matchRoutine_EvaluationTest" ---
    mp4_match_p3 = visual.MovieStim(
        win, name='mp4_match_p3',
        filename=None, movieLib='ffpyplayer',
        loop=True, volume=1.0, noAudio=True,
        pos=(0, 0.18), size=(0.65, 0.40625), units=win.units,
        ori=0.0, anchor='center',opacity=None, contrast=1.0,
        depth=-1
    )
    match_prompt_p3 = visual.TextStim(win=win, name='match_prompt_p3',
        text='Does this sentence describe the animation?',
        font='Arial',
        pos=(0, -0.08), draggable=False, height=0.035, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-2.0);
    sentence_match_p3 = visual.TextStim(win=win, name='sentence_match_p3',
        text='',
        font='Arial',
        pos=(0, -0.23), draggable=False, height=0.035, wrapWidth=None, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-3.0);
    match_no_p3 = visual.ButtonStim(win, 
        text='No', font='Arial',
        pos=(0.18, -0.36),
        letterHeight=0.028,
        size=(0.25, 0.15), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='match_no_p3',
        depth=-4
    )
    match_no_p3.buttonClock = core.Clock()
    match_yes_p3 = visual.ButtonStim(win, 
        text='Yes', font='Arial',
        pos=(-0.18, -0.36),
        letterHeight=0.028,
        size=(0.25, 0.15), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='match_yes_p3',
        depth=-5
    )
    match_yes_p3.buttonClock = core.Clock()
    
    # --- Initialize components for Routine "sentenceBuildRoutine_Test" ---
    mp4_build_test = visual.MovieStim(
        win, name='mp4_build_test',
        filename=None, movieLib='ffpyplayer',
        loop=True, volume=1.0, noAudio=True,
        pos=(0, 0.18), size=(0.65, 0.40625), units=win.units,
        ori=0.0, anchor='center',opacity=None, contrast=1.0,
        depth=-1
    )
    build_prompt_test_text = visual.TextStim(win=win, name='build_prompt_test_text',
        text='Select the words to build a sentence describing the animation.',
        font='Arial',
        pos=(0, -0.065), draggable=False, height=0.035, wrapWidth=1.3, ori=0.0, 
        color='black', colorSpace='rgb', opacity=1.0, 
        languageStyle='LTR',
        depth=-2.0);
    built_sentence_test = visual.TextStim(win=win, name='built_sentence_test',
        text='',
        font='Arial',
        pos=(0, -0.0115), draggable=False, height=0.035, wrapWidth=1.35, ori=0.0, 
        color='black', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-3.0);
    word_spickle_test = visual.ButtonStim(win, 
        text='spickle', font='Arial',
        pos=(-0.44, -0.18),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_spickle_test',
        depth=-4
    )
    word_spickle_test.buttonClock = core.Clock()
    word_smoodle_test = visual.ButtonStim(win, 
        text='smoodle', font='Arial',
        pos=(-0.22, -0.18),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_smoodle_test',
        depth=-5
    )
    word_smoodle_test.buttonClock = core.Clock()
    word_impo_test = visual.ButtonStim(win, 
        text='impo', font='Arial',
        pos=(0, -0.18),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_impo_test',
        depth=-6
    )
    word_impo_test.buttonClock = core.Clock()
    word_ulpa_test = visual.ButtonStim(win, 
        text='ulpa', font='Arial',
        pos=(0.22, -0.18),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_ulpa_test',
        depth=-7
    )
    word_ulpa_test.buttonClock = core.Clock()
    word_brank_test = visual.ButtonStim(win, 
        text='brank', font='Arial',
        pos=(0.44, -0.18),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_brank_test',
        depth=-8
    )
    word_brank_test.buttonClock = core.Clock()
    word_nibrank_test = visual.ButtonStim(win, 
        text='nibrank', font='Arial',
        pos=(-0.44, -0.245),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_nibrank_test',
        depth=-9
    )
    word_nibrank_test.buttonClock = core.Clock()
    word_swoot_test = visual.ButtonStim(win, 
        text='swoot', font='Arial',
        pos=(-0.22, -0.245),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_swoot_test',
        depth=-10
    )
    word_swoot_test.buttonClock = core.Clock()
    word_strat_test = visual.ButtonStim(win, 
        text='strat', font='Arial',
        pos=(0, -0.245),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_strat_test',
        depth=-11
    )
    word_strat_test.buttonClock = core.Clock()
    word_roroto_test = visual.ButtonStim(win, 
        text='roroto', font='Arial',
        pos=(0.22, -0.245),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_roroto_test',
        depth=-12
    )
    word_roroto_test.buttonClock = core.Clock()
    word_nonoro_test = visual.ButtonStim(win, 
        text='nonoro', font='Arial',
        pos=(0.44, -0.245),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_nonoro_test',
        depth=-13
    )
    word_nonoro_test.buttonClock = core.Clock()
    word_purpun_test = visual.ButtonStim(win, 
        text='purpun', font='Arial',
        pos=(-0.22, -0.31),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_purpun_test',
        depth=-14
    )
    word_purpun_test.buttonClock = core.Clock()
    word_oran_test = visual.ButtonStim(win, 
        text='oran', font='Arial',
        pos=(0, -0.31),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_oran_test',
        depth=-15
    )
    word_oran_test.buttonClock = core.Clock()
    word_muvu_test = visual.ButtonStim(win, 
        text='muvu', font='Arial',
        pos=(0.22, -0.31),
        letterHeight=0.016,
        size=(0.20, 0.05), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='word_muvu_test',
        depth=-16
    )
    word_muvu_test.buttonClock = core.Clock()
    undo_build_test = visual.ButtonStim(win, 
        text='Undo', font='Arial',
        pos=(-0.34, -0.405),
        letterHeight=0.024,
        size=(0.25, 0.065), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='undo_build_test',
        depth=-17
    )
    undo_build_test.buttonClock = core.Clock()
    clear_build_test = visual.ButtonStim(win, 
        text='Clear', font='Arial',
        pos=(0, -0.405),
        letterHeight=0.024,
        size=(0.25, 0.065), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgrey', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='clear_build_test',
        depth=-18
    )
    clear_build_test.buttonClock = core.Clock()
    submit_build_test = visual.ButtonStim(win, 
        text='Submit', font='Arial',
        pos=(0.34, -0.405),
        letterHeight=0.024,
        size=(0.25, 0.065), 
        ori=0.0
        ,borderWidth=0.003,
        fillColor='lightgreen', borderColor='darkgrey',
        color='black', colorSpace='rgb',
        opacity=1.0,
        bold=True, italic=False,
        padding=None,
        anchor='center',
        name='submit_build_test',
        depth=-19
    )
    submit_build_test.buttonClock = core.Clock()
    build_warningmessage_text = visual.TextStim(win=win, name='build_warningmessage_text',
        text='',
        font='Arial',
        pos=(0, -0.475), draggable=False, height=0.024, wrapWidth=None, ori=0.0, 
        color='darkred', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-20.0);
    
    # create some handy timers
    
    # global clock to track the time since experiment started
    if globalClock is None:
        # create a clock if not given one
        globalClock = core.Clock()
    if isinstance(globalClock, str):
        # if given a string, make a clock accoridng to it
        if globalClock == 'float':
            # get timestamps as a simple value
            globalClock = core.Clock(format='float')
        elif globalClock == 'iso':
            # get timestamps in ISO format
            globalClock = core.Clock(format='%Y-%m-%d_%H:%M:%S.%f%z')
        else:
            # get timestamps in a custom format
            globalClock = core.Clock(format=globalClock)
    if ioServer is not None:
        ioServer.syncClock(globalClock)
    logging.setDefaultClock(globalClock)
    if eyetracker is not None:
        eyetracker.enableEventReporting()
    # routine timer to track time remaining of each (possibly non-slip) routine
    routineTimer = core.Clock()
    win.flip()  # flip window to reset last flip timer
    # store the exact time the global clock started
    expInfo['expStart'] = data.getDateStr(
        format='%Y-%m-%d %Hh%M.%S.%f %z', fractionalSecondDigits=6
    )
    
    # --- Prepare to start Routine "prewelcome" ---
    # create an object to store info about Routine prewelcome
    prewelcome = data.Routine(
        name='prewelcome',
        components=[prewelcome_text, continue_prewelcome],
    )
    prewelcome.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # reset continue_prewelcome to account for continued clicks & clear times on/off
    continue_prewelcome.reset()
    # store start times for prewelcome
    prewelcome.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    prewelcome.tStart = globalClock.getTime(format='float')
    prewelcome.status = STARTED
    thisExp.addData('prewelcome.started', prewelcome.tStart)
    prewelcome.maxDuration = None
    # keep track of which components have finished
    prewelcomeComponents = prewelcome.components
    for thisComponent in prewelcome.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "prewelcome" ---
    thisExp.currentRoutine = prewelcome
    prewelcome.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *prewelcome_text* updates
        
        # if prewelcome_text is starting this frame...
        if prewelcome_text.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            prewelcome_text.frameNStart = frameN  # exact frame index
            prewelcome_text.tStart = t  # local t and not account for scr refresh
            prewelcome_text.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(prewelcome_text, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'prewelcome_text.started')
            # update status
            prewelcome_text.status = STARTED
            prewelcome_text.setAutoDraw(True)
        
        # if prewelcome_text is active this frame...
        if prewelcome_text.status == STARTED:
            # update params
            pass
        # *continue_prewelcome* updates
        
        # if continue_prewelcome is starting this frame...
        if continue_prewelcome.status == NOT_STARTED and tThisFlip >= 3-frameTolerance:
            # keep track of start time/frame for later
            continue_prewelcome.frameNStart = frameN  # exact frame index
            continue_prewelcome.tStart = t  # local t and not account for scr refresh
            continue_prewelcome.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(continue_prewelcome, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'continue_prewelcome.started')
            # update status
            continue_prewelcome.status = STARTED
            win.callOnFlip(continue_prewelcome.buttonClock.reset)
            continue_prewelcome.setAutoDraw(True)
        
        # if continue_prewelcome is active this frame...
        if continue_prewelcome.status == STARTED:
            # update params
            pass
            # check whether continue_prewelcome has been pressed
            if continue_prewelcome.isClicked:
                if not continue_prewelcome.wasClicked:
                    # if this is a new click, store time of first click and clicked until
                    continue_prewelcome.timesOn.append(routineTimer.getTime())
                    continue_prewelcome.timesOff.append(routineTimer.getTime())
                elif len(continue_prewelcome.timesOff):
                    # if click is continuing from last frame, update time of clicked until
                    continue_prewelcome.timesOff[-1] = routineTimer.getTime()
                if not continue_prewelcome.wasClicked:
                    # end routine when continue_prewelcome is clicked
                    continueRoutine = False
                if not continue_prewelcome.wasClicked:
                    # run callback code when continue_prewelcome is clicked
                    pass
        # take note of whether continue_prewelcome was clicked, so that next frame we know if clicks are new
        continue_prewelcome.wasClicked = continue_prewelcome.isClicked and continue_prewelcome.status == STARTED
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=prewelcome,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            prewelcome.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if prewelcome.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in prewelcome.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "prewelcome" ---
    for thisComponent in prewelcome.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for prewelcome
    prewelcome.tStop = globalClock.getTime(format='float')
    prewelcome.tStopRefresh = tThisFlipGlobal
    thisExp.addData('prewelcome.stopped', prewelcome.tStop)
    thisExp.addData('continue_prewelcome.numClicks', continue_prewelcome.numClicks)
    if continue_prewelcome.numClicks:
       thisExp.addData('continue_prewelcome.timesOn', continue_prewelcome.timesOn[0])
       thisExp.addData('continue_prewelcome.timesOff', continue_prewelcome.timesOff[0])
    else:
       thisExp.addData('continue_prewelcome.timesOn', "")
       thisExp.addData('continue_prewelcome.timesOff', "")
    thisExp.nextEntry()
    # the Routine "prewelcome" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "welcome_and_instructions" ---
    # create an object to store info about Routine welcome_and_instructions
    welcome_and_instructions = data.Routine(
        name='welcome_and_instructions',
        components=[welcome_text, continue_welcome],
    )
    welcome_and_instructions.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # reset continue_welcome to account for continued clicks & clear times on/off
    continue_welcome.reset()
    # store start times for welcome_and_instructions
    welcome_and_instructions.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    welcome_and_instructions.tStart = globalClock.getTime(format='float')
    welcome_and_instructions.status = STARTED
    thisExp.addData('welcome_and_instructions.started', welcome_and_instructions.tStart)
    welcome_and_instructions.maxDuration = None
    # keep track of which components have finished
    welcome_and_instructionsComponents = welcome_and_instructions.components
    for thisComponent in welcome_and_instructions.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "welcome_and_instructions" ---
    thisExp.currentRoutine = welcome_and_instructions
    welcome_and_instructions.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *welcome_text* updates
        
        # if welcome_text is starting this frame...
        if welcome_text.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            welcome_text.frameNStart = frameN  # exact frame index
            welcome_text.tStart = t  # local t and not account for scr refresh
            welcome_text.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(welcome_text, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'welcome_text.started')
            # update status
            welcome_text.status = STARTED
            welcome_text.setAutoDraw(True)
        
        # if welcome_text is active this frame...
        if welcome_text.status == STARTED:
            # update params
            pass
        # *continue_welcome* updates
        
        # if continue_welcome is starting this frame...
        if continue_welcome.status == NOT_STARTED and tThisFlip >= 3-frameTolerance:
            # keep track of start time/frame for later
            continue_welcome.frameNStart = frameN  # exact frame index
            continue_welcome.tStart = t  # local t and not account for scr refresh
            continue_welcome.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(continue_welcome, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'continue_welcome.started')
            # update status
            continue_welcome.status = STARTED
            win.callOnFlip(continue_welcome.buttonClock.reset)
            continue_welcome.setAutoDraw(True)
        
        # if continue_welcome is active this frame...
        if continue_welcome.status == STARTED:
            # update params
            pass
            # check whether continue_welcome has been pressed
            if continue_welcome.isClicked:
                if not continue_welcome.wasClicked:
                    # if this is a new click, store time of first click and clicked until
                    continue_welcome.timesOn.append(routineTimer.getTime())
                    continue_welcome.timesOff.append(routineTimer.getTime())
                elif len(continue_welcome.timesOff):
                    # if click is continuing from last frame, update time of clicked until
                    continue_welcome.timesOff[-1] = routineTimer.getTime()
                if not continue_welcome.wasClicked:
                    # end routine when continue_welcome is clicked
                    continueRoutine = False
                if not continue_welcome.wasClicked:
                    # run callback code when continue_welcome is clicked
                    pass
        # take note of whether continue_welcome was clicked, so that next frame we know if clicks are new
        continue_welcome.wasClicked = continue_welcome.isClicked and continue_welcome.status == STARTED
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=welcome_and_instructions,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            welcome_and_instructions.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if welcome_and_instructions.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in welcome_and_instructions.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "welcome_and_instructions" ---
    for thisComponent in welcome_and_instructions.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for welcome_and_instructions
    welcome_and_instructions.tStop = globalClock.getTime(format='float')
    welcome_and_instructions.tStopRefresh = tThisFlipGlobal
    thisExp.addData('welcome_and_instructions.stopped', welcome_and_instructions.tStop)
    thisExp.addData('continue_welcome.numClicks', continue_welcome.numClicks)
    if continue_welcome.numClicks:
       thisExp.addData('continue_welcome.timesOn', continue_welcome.timesOn[0])
       thisExp.addData('continue_welcome.timesOff', continue_welcome.timesOff[0])
    else:
       thisExp.addData('continue_welcome.timesOn', "")
       thisExp.addData('continue_welcome.timesOff', "")
    thisExp.nextEntry()
    # the Routine "welcome_and_instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "instructions2" ---
    # create an object to store info about Routine instructions2
    instructions2 = data.Routine(
        name='instructions2',
        components=[welcome_text_2, continue_welcome_2],
    )
    instructions2.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # reset continue_welcome_2 to account for continued clicks & clear times on/off
    continue_welcome_2.reset()
    # store start times for instructions2
    instructions2.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    instructions2.tStart = globalClock.getTime(format='float')
    instructions2.status = STARTED
    thisExp.addData('instructions2.started', instructions2.tStart)
    instructions2.maxDuration = None
    # keep track of which components have finished
    instructions2Components = instructions2.components
    for thisComponent in instructions2.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "instructions2" ---
    thisExp.currentRoutine = instructions2
    instructions2.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *welcome_text_2* updates
        
        # if welcome_text_2 is starting this frame...
        if welcome_text_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            welcome_text_2.frameNStart = frameN  # exact frame index
            welcome_text_2.tStart = t  # local t and not account for scr refresh
            welcome_text_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(welcome_text_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'welcome_text_2.started')
            # update status
            welcome_text_2.status = STARTED
            welcome_text_2.setAutoDraw(True)
        
        # if welcome_text_2 is active this frame...
        if welcome_text_2.status == STARTED:
            # update params
            pass
        # *continue_welcome_2* updates
        
        # if continue_welcome_2 is starting this frame...
        if continue_welcome_2.status == NOT_STARTED and tThisFlip >= 3-frameTolerance:
            # keep track of start time/frame for later
            continue_welcome_2.frameNStart = frameN  # exact frame index
            continue_welcome_2.tStart = t  # local t and not account for scr refresh
            continue_welcome_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(continue_welcome_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'continue_welcome_2.started')
            # update status
            continue_welcome_2.status = STARTED
            win.callOnFlip(continue_welcome_2.buttonClock.reset)
            continue_welcome_2.setAutoDraw(True)
        
        # if continue_welcome_2 is active this frame...
        if continue_welcome_2.status == STARTED:
            # update params
            pass
            # check whether continue_welcome_2 has been pressed
            if continue_welcome_2.isClicked:
                if not continue_welcome_2.wasClicked:
                    # if this is a new click, store time of first click and clicked until
                    continue_welcome_2.timesOn.append(routineTimer.getTime())
                    continue_welcome_2.timesOff.append(routineTimer.getTime())
                elif len(continue_welcome_2.timesOff):
                    # if click is continuing from last frame, update time of clicked until
                    continue_welcome_2.timesOff[-1] = routineTimer.getTime()
                if not continue_welcome_2.wasClicked:
                    # end routine when continue_welcome_2 is clicked
                    continueRoutine = False
                if not continue_welcome_2.wasClicked:
                    # run callback code when continue_welcome_2 is clicked
                    pass
        # take note of whether continue_welcome_2 was clicked, so that next frame we know if clicks are new
        continue_welcome_2.wasClicked = continue_welcome_2.isClicked and continue_welcome_2.status == STARTED
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=instructions2,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            instructions2.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if instructions2.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in instructions2.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "instructions2" ---
    for thisComponent in instructions2.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for instructions2
    instructions2.tStop = globalClock.getTime(format='float')
    instructions2.tStopRefresh = tThisFlipGlobal
    thisExp.addData('instructions2.stopped', instructions2.tStop)
    thisExp.addData('continue_welcome_2.numClicks', continue_welcome_2.numClicks)
    if continue_welcome_2.numClicks:
       thisExp.addData('continue_welcome_2.timesOn', continue_welcome_2.timesOn[0])
       thisExp.addData('continue_welcome_2.timesOff', continue_welcome_2.timesOff[0])
    else:
       thisExp.addData('continue_welcome_2.timesOn', "")
       thisExp.addData('continue_welcome_2.timesOff', "")
    thisExp.nextEntry()
    # the Routine "instructions2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "select_order" ---
    # create an object to store info about Routine select_order
    select_order = data.Routine(
        name='select_order',
        components=[],
    )
    select_order.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # store start times for select_order
    select_order.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    select_order.tStart = globalClock.getTime(format='float')
    select_order.status = STARTED
    thisExp.addData('select_order.started', select_order.tStart)
    select_order.maxDuration = None
    # keep track of which components have finished
    select_orderComponents = select_order.components
    for thisComponent in select_order.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "select_order" ---
    thisExp.currentRoutine = select_order
    select_order.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=select_order,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            select_order.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if select_order.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in select_order.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "select_order" ---
    for thisComponent in select_order.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for select_order
    select_order.tStop = globalClock.getTime(format='float')
    select_order.tStopRefresh = tThisFlipGlobal
    thisExp.addData('select_order.stopped', select_order.tStop)
    thisExp.nextEntry()
    # the Routine "select_order" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "instructions_vocab" ---
    # create an object to store info about Routine instructions_vocab
    instructions_vocab = data.Routine(
        name='instructions_vocab',
        components=[instructions_text_p1_2, start_exposure_p1_2],
    )
    instructions_vocab.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # reset start_exposure_p1_2 to account for continued clicks & clear times on/off
    start_exposure_p1_2.reset()
    # store start times for instructions_vocab
    instructions_vocab.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    instructions_vocab.tStart = globalClock.getTime(format='float')
    instructions_vocab.status = STARTED
    thisExp.addData('instructions_vocab.started', instructions_vocab.tStart)
    instructions_vocab.maxDuration = None
    # keep track of which components have finished
    instructions_vocabComponents = instructions_vocab.components
    for thisComponent in instructions_vocab.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "instructions_vocab" ---
    thisExp.currentRoutine = instructions_vocab
    instructions_vocab.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *instructions_text_p1_2* updates
        
        # if instructions_text_p1_2 is starting this frame...
        if instructions_text_p1_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            instructions_text_p1_2.frameNStart = frameN  # exact frame index
            instructions_text_p1_2.tStart = t  # local t and not account for scr refresh
            instructions_text_p1_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(instructions_text_p1_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'instructions_text_p1_2.started')
            # update status
            instructions_text_p1_2.status = STARTED
            instructions_text_p1_2.setAutoDraw(True)
        
        # if instructions_text_p1_2 is active this frame...
        if instructions_text_p1_2.status == STARTED:
            # update params
            pass
        # *start_exposure_p1_2* updates
        
        # if start_exposure_p1_2 is starting this frame...
        if start_exposure_p1_2.status == NOT_STARTED and tThisFlip >= 3-frameTolerance:
            # keep track of start time/frame for later
            start_exposure_p1_2.frameNStart = frameN  # exact frame index
            start_exposure_p1_2.tStart = t  # local t and not account for scr refresh
            start_exposure_p1_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(start_exposure_p1_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'start_exposure_p1_2.started')
            # update status
            start_exposure_p1_2.status = STARTED
            win.callOnFlip(start_exposure_p1_2.buttonClock.reset)
            start_exposure_p1_2.setAutoDraw(True)
        
        # if start_exposure_p1_2 is active this frame...
        if start_exposure_p1_2.status == STARTED:
            # update params
            pass
            # check whether start_exposure_p1_2 has been pressed
            if start_exposure_p1_2.isClicked:
                if not start_exposure_p1_2.wasClicked:
                    # if this is a new click, store time of first click and clicked until
                    start_exposure_p1_2.timesOn.append(routineTimer.getTime())
                    start_exposure_p1_2.timesOff.append(routineTimer.getTime())
                elif len(start_exposure_p1_2.timesOff):
                    # if click is continuing from last frame, update time of clicked until
                    start_exposure_p1_2.timesOff[-1] = routineTimer.getTime()
                if not start_exposure_p1_2.wasClicked:
                    # end routine when start_exposure_p1_2 is clicked
                    continueRoutine = False
                if not start_exposure_p1_2.wasClicked:
                    # run callback code when start_exposure_p1_2 is clicked
                    pass
        # take note of whether start_exposure_p1_2 was clicked, so that next frame we know if clicks are new
        start_exposure_p1_2.wasClicked = start_exposure_p1_2.isClicked and start_exposure_p1_2.status == STARTED
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=instructions_vocab,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            instructions_vocab.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if instructions_vocab.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in instructions_vocab.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "instructions_vocab" ---
    for thisComponent in instructions_vocab.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for instructions_vocab
    instructions_vocab.tStop = globalClock.getTime(format='float')
    instructions_vocab.tStopRefresh = tThisFlipGlobal
    thisExp.addData('instructions_vocab.stopped', instructions_vocab.tStop)
    thisExp.addData('start_exposure_p1_2.numClicks', start_exposure_p1_2.numClicks)
    if start_exposure_p1_2.numClicks:
       thisExp.addData('start_exposure_p1_2.timesOn', start_exposure_p1_2.timesOn[0])
       thisExp.addData('start_exposure_p1_2.timesOff', start_exposure_p1_2.timesOff[0])
    else:
       thisExp.addData('start_exposure_p1_2.timesOn', "")
       thisExp.addData('start_exposure_p1_2.timesOff', "")
    thisExp.nextEntry()
    # the Routine "instructions_vocab" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # set up handler to look after randomisation of conditions etc
    vocabTeachingLoop = data.TrialHandler2(
        name='vocabTeachingLoop',
        nReps=1, 
        method='sequential', 
        extraInfo=expInfo, 
        originPath=-1, 
        trialList=data.importConditions('VocabTeach_conditions.xlsx'), 
        seed=None, 
        isTrials=True, 
    )
    thisExp.addLoop(vocabTeachingLoop)  # add the loop to the experiment
    thisVocabTeachingLoop = vocabTeachingLoop.trialList[0]  # so we can initialise stimuli with some values
    # abbreviate parameter names if possible (e.g. rgb = thisVocabTeachingLoop.rgb)
    if thisVocabTeachingLoop != None:
        for paramName in thisVocabTeachingLoop:
            globals()[paramName] = thisVocabTeachingLoop[paramName]
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    for thisVocabTeachingLoop in vocabTeachingLoop:
        vocabTeachingLoop.status = STARTED
        if hasattr(thisVocabTeachingLoop, 'status'):
            thisVocabTeachingLoop.status = STARTED
        currentLoop = vocabTeachingLoop
        thisExp.timestampOnFlip(win, 'thisRow.t', format=globalClock.format)
        if thisSession is not None:
            # if running in a Session with a Liaison client, send data up to now
            thisSession.sendExperimentData()
        # abbreviate parameter names if possible (e.g. rgb = thisVocabTeachingLoop.rgb)
        if thisVocabTeachingLoop != None:
            for paramName in thisVocabTeachingLoop:
                globals()[paramName] = thisVocabTeachingLoop[paramName]
        
        # --- Prepare to start Routine "vocab_teaching" ---
        # create an object to store info about Routine vocab_teaching
        vocab_teaching = data.Routine(
            name='vocab_teaching',
            components=[vocab_teaching_image, vocab_teaching_word, vocab_next_button],
        )
        vocab_teaching.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        vocab_teaching_image.setImage("vocab_" + Picture + ".png")
        vocab_teaching_word.setText(Word)
        # reset vocab_next_button to account for continued clicks & clear times on/off
        vocab_next_button.reset()
        # store start times for vocab_teaching
        vocab_teaching.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        vocab_teaching.tStart = globalClock.getTime(format='float')
        vocab_teaching.status = STARTED
        thisExp.addData('vocab_teaching.started', vocab_teaching.tStart)
        vocab_teaching.maxDuration = None
        # keep track of which components have finished
        vocab_teachingComponents = vocab_teaching.components
        for thisComponent in vocab_teaching.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "vocab_teaching" ---
        thisExp.currentRoutine = vocab_teaching
        vocab_teaching.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisVocabTeachingLoop, 'status') and thisVocabTeachingLoop.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *vocab_teaching_image* updates
            
            # if vocab_teaching_image is starting this frame...
            if vocab_teaching_image.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                vocab_teaching_image.frameNStart = frameN  # exact frame index
                vocab_teaching_image.tStart = t  # local t and not account for scr refresh
                vocab_teaching_image.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(vocab_teaching_image, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'vocab_teaching_image.started')
                # update status
                vocab_teaching_image.status = STARTED
                vocab_teaching_image.setAutoDraw(True)
            
            # if vocab_teaching_image is active this frame...
            if vocab_teaching_image.status == STARTED:
                # update params
                pass
            
            # *vocab_teaching_word* updates
            
            # if vocab_teaching_word is starting this frame...
            if vocab_teaching_word.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                vocab_teaching_word.frameNStart = frameN  # exact frame index
                vocab_teaching_word.tStart = t  # local t and not account for scr refresh
                vocab_teaching_word.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(vocab_teaching_word, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'vocab_teaching_word.started')
                # update status
                vocab_teaching_word.status = STARTED
                vocab_teaching_word.setAutoDraw(True)
            
            # if vocab_teaching_word is active this frame...
            if vocab_teaching_word.status == STARTED:
                # update params
                pass
            # *vocab_next_button* updates
            
            # if vocab_next_button is starting this frame...
            if vocab_next_button.status == NOT_STARTED and tThisFlip >= 1-frameTolerance:
                # keep track of start time/frame for later
                vocab_next_button.frameNStart = frameN  # exact frame index
                vocab_next_button.tStart = t  # local t and not account for scr refresh
                vocab_next_button.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(vocab_next_button, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'vocab_next_button.started')
                # update status
                vocab_next_button.status = STARTED
                win.callOnFlip(vocab_next_button.buttonClock.reset)
                vocab_next_button.setAutoDraw(True)
            
            # if vocab_next_button is active this frame...
            if vocab_next_button.status == STARTED:
                # update params
                pass
                # check whether vocab_next_button has been pressed
                if vocab_next_button.isClicked:
                    if not vocab_next_button.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        vocab_next_button.timesOn.append(vocab_next_button.buttonClock.getTime())
                        vocab_next_button.timesOff.append(vocab_next_button.buttonClock.getTime())
                    elif len(vocab_next_button.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        vocab_next_button.timesOff[-1] = vocab_next_button.buttonClock.getTime()
                    if not vocab_next_button.wasClicked:
                        # end routine when vocab_next_button is clicked
                        continueRoutine = False
                    if not vocab_next_button.wasClicked:
                        # run callback code when vocab_next_button is clicked
                        pass
            # take note of whether vocab_next_button was clicked, so that next frame we know if clicks are new
            vocab_next_button.wasClicked = vocab_next_button.isClicked and vocab_next_button.status == STARTED
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=vocab_teaching,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                vocab_teaching.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if vocab_teaching.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in vocab_teaching.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "vocab_teaching" ---
        for thisComponent in vocab_teaching.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for vocab_teaching
        vocab_teaching.tStop = globalClock.getTime(format='float')
        vocab_teaching.tStopRefresh = tThisFlipGlobal
        thisExp.addData('vocab_teaching.stopped', vocab_teaching.tStop)
        vocabTeachingLoop.addData('vocab_next_button.numClicks', vocab_next_button.numClicks)
        if vocab_next_button.numClicks:
           vocabTeachingLoop.addData('vocab_next_button.timesOn', vocab_next_button.timesOn)
           vocabTeachingLoop.addData('vocab_next_button.timesOff', vocab_next_button.timesOff)
        else:
           vocabTeachingLoop.addData('vocab_next_button.timesOn', "")
           vocabTeachingLoop.addData('vocab_next_button.timesOff', "")
        # the Routine "vocab_teaching" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        # mark thisVocabTeachingLoop as finished
        if hasattr(thisVocabTeachingLoop, 'status'):
            thisVocabTeachingLoop.status = FINISHED
        # if awaiting a pause, pause now
        if vocabTeachingLoop.status == PAUSED:
            thisExp.status = PAUSED
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[globalClock], 
            )
            # once done pausing, restore running status
            vocabTeachingLoop.status = STARTED
        thisExp.nextEntry()
        
    # completed 1 repeats of 'vocabTeachingLoop'
    vocabTeachingLoop.status = FINISHED
    
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    # set up handler to look after randomisation of conditions etc
    vocabQuizLoop = data.TrialHandler2(
        name='vocabQuizLoop',
        nReps=1, 
        method='random', 
        extraInfo=expInfo, 
        originPath=-1, 
        trialList=data.importConditions('VocabTeach_conditions.xlsx'), 
        seed=None, 
        isTrials=True, 
    )
    thisExp.addLoop(vocabQuizLoop)  # add the loop to the experiment
    thisVocabQuizLoop = vocabQuizLoop.trialList[0]  # so we can initialise stimuli with some values
    # abbreviate parameter names if possible (e.g. rgb = thisVocabQuizLoop.rgb)
    if thisVocabQuizLoop != None:
        for paramName in thisVocabQuizLoop:
            globals()[paramName] = thisVocabQuizLoop[paramName]
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    for thisVocabQuizLoop in vocabQuizLoop:
        vocabQuizLoop.status = STARTED
        if hasattr(thisVocabQuizLoop, 'status'):
            thisVocabQuizLoop.status = STARTED
        currentLoop = vocabQuizLoop
        thisExp.timestampOnFlip(win, 'thisRow.t', format=globalClock.format)
        if thisSession is not None:
            # if running in a Session with a Liaison client, send data up to now
            thisSession.sendExperimentData()
        # abbreviate parameter names if possible (e.g. rgb = thisVocabQuizLoop.rgb)
        if thisVocabQuizLoop != None:
            for paramName in thisVocabQuizLoop:
                globals()[paramName] = thisVocabQuizLoop[paramName]
        
        # --- Prepare to start Routine "vocab_quiz" ---
        # create an object to store info about Routine vocab_quiz
        vocab_quiz = data.Routine(
            name='vocab_quiz',
            components=[vocab_quiz_image, vocab_quiz_prompt, quiz_spickle, quiz_smoodle, quiz_purpun, quiz_oran, vocab_quiz_feedback],
        )
        vocab_quiz.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        vocab_quiz_image.setImage("vocab_" + Picture + ".png")
        # reset quiz_spickle to account for continued clicks & clear times on/off
        quiz_spickle.reset()
        # reset quiz_smoodle to account for continued clicks & clear times on/off
        quiz_smoodle.reset()
        # reset quiz_purpun to account for continued clicks & clear times on/off
        quiz_purpun.reset()
        # reset quiz_oran to account for continued clicks & clear times on/off
        quiz_oran.reset()
        # Run 'Begin Routine' code from vocab_quiz_logic
        vocab_buttons = [
            (quiz_spickle, "spickle"),
            (quiz_smoodle, "smoodle"),
            (quiz_purpun, "purpun"),
            (quiz_oran, "oran")
        ]
        
        vocab_last_clicks = [
            button.numClicks for button, label in vocab_buttons
        ]
        
        vocab_feedback = ""
        vocab_attempts = 0
        
        vocab_first_response = ""
        vocab_first_correct = False
        vocab_first_rt = None
        
        vocab_final_response = ""
        vocab_correct_rt = None
        
        vocab_finish_time = None
        # store start times for vocab_quiz
        vocab_quiz.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        vocab_quiz.tStart = globalClock.getTime(format='float')
        vocab_quiz.status = STARTED
        thisExp.addData('vocab_quiz.started', vocab_quiz.tStart)
        vocab_quiz.maxDuration = None
        # keep track of which components have finished
        vocab_quizComponents = vocab_quiz.components
        for thisComponent in vocab_quiz.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "vocab_quiz" ---
        thisExp.currentRoutine = vocab_quiz
        vocab_quiz.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisVocabQuizLoop, 'status') and thisVocabQuizLoop.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *vocab_quiz_image* updates
            
            # if vocab_quiz_image is starting this frame...
            if vocab_quiz_image.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                vocab_quiz_image.frameNStart = frameN  # exact frame index
                vocab_quiz_image.tStart = t  # local t and not account for scr refresh
                vocab_quiz_image.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(vocab_quiz_image, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'vocab_quiz_image.started')
                # update status
                vocab_quiz_image.status = STARTED
                vocab_quiz_image.setAutoDraw(True)
            
            # if vocab_quiz_image is active this frame...
            if vocab_quiz_image.status == STARTED:
                # update params
                pass
            
            # *vocab_quiz_prompt* updates
            
            # if vocab_quiz_prompt is starting this frame...
            if vocab_quiz_prompt.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                vocab_quiz_prompt.frameNStart = frameN  # exact frame index
                vocab_quiz_prompt.tStart = t  # local t and not account for scr refresh
                vocab_quiz_prompt.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(vocab_quiz_prompt, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'vocab_quiz_prompt.started')
                # update status
                vocab_quiz_prompt.status = STARTED
                vocab_quiz_prompt.setAutoDraw(True)
            
            # if vocab_quiz_prompt is active this frame...
            if vocab_quiz_prompt.status == STARTED:
                # update params
                pass
            # *quiz_spickle* updates
            
            # if quiz_spickle is starting this frame...
            if quiz_spickle.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                quiz_spickle.frameNStart = frameN  # exact frame index
                quiz_spickle.tStart = t  # local t and not account for scr refresh
                quiz_spickle.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(quiz_spickle, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'quiz_spickle.started')
                # update status
                quiz_spickle.status = STARTED
                win.callOnFlip(quiz_spickle.buttonClock.reset)
                quiz_spickle.setAutoDraw(True)
            
            # if quiz_spickle is active this frame...
            if quiz_spickle.status == STARTED:
                # update params
                pass
                # check whether quiz_spickle has been pressed
                if quiz_spickle.isClicked:
                    if not quiz_spickle.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        quiz_spickle.timesOn.append(quiz_spickle.buttonClock.getTime())
                        quiz_spickle.timesOff.append(quiz_spickle.buttonClock.getTime())
                    elif len(quiz_spickle.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        quiz_spickle.timesOff[-1] = quiz_spickle.buttonClock.getTime()
                    if not quiz_spickle.wasClicked:
                        # run callback code when quiz_spickle is clicked
                        pass
            # take note of whether quiz_spickle was clicked, so that next frame we know if clicks are new
            quiz_spickle.wasClicked = quiz_spickle.isClicked and quiz_spickle.status == STARTED
            # *quiz_smoodle* updates
            
            # if quiz_smoodle is starting this frame...
            if quiz_smoodle.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                quiz_smoodle.frameNStart = frameN  # exact frame index
                quiz_smoodle.tStart = t  # local t and not account for scr refresh
                quiz_smoodle.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(quiz_smoodle, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'quiz_smoodle.started')
                # update status
                quiz_smoodle.status = STARTED
                win.callOnFlip(quiz_smoodle.buttonClock.reset)
                quiz_smoodle.setAutoDraw(True)
            
            # if quiz_smoodle is active this frame...
            if quiz_smoodle.status == STARTED:
                # update params
                pass
                # check whether quiz_smoodle has been pressed
                if quiz_smoodle.isClicked:
                    if not quiz_smoodle.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        quiz_smoodle.timesOn.append(quiz_smoodle.buttonClock.getTime())
                        quiz_smoodle.timesOff.append(quiz_smoodle.buttonClock.getTime())
                    elif len(quiz_smoodle.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        quiz_smoodle.timesOff[-1] = quiz_smoodle.buttonClock.getTime()
                    if not quiz_smoodle.wasClicked:
                        # run callback code when quiz_smoodle is clicked
                        pass
            # take note of whether quiz_smoodle was clicked, so that next frame we know if clicks are new
            quiz_smoodle.wasClicked = quiz_smoodle.isClicked and quiz_smoodle.status == STARTED
            # *quiz_purpun* updates
            
            # if quiz_purpun is starting this frame...
            if quiz_purpun.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                quiz_purpun.frameNStart = frameN  # exact frame index
                quiz_purpun.tStart = t  # local t and not account for scr refresh
                quiz_purpun.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(quiz_purpun, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'quiz_purpun.started')
                # update status
                quiz_purpun.status = STARTED
                win.callOnFlip(quiz_purpun.buttonClock.reset)
                quiz_purpun.setAutoDraw(True)
            
            # if quiz_purpun is active this frame...
            if quiz_purpun.status == STARTED:
                # update params
                pass
                # check whether quiz_purpun has been pressed
                if quiz_purpun.isClicked:
                    if not quiz_purpun.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        quiz_purpun.timesOn.append(quiz_purpun.buttonClock.getTime())
                        quiz_purpun.timesOff.append(quiz_purpun.buttonClock.getTime())
                    elif len(quiz_purpun.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        quiz_purpun.timesOff[-1] = quiz_purpun.buttonClock.getTime()
                    if not quiz_purpun.wasClicked:
                        # run callback code when quiz_purpun is clicked
                        pass
            # take note of whether quiz_purpun was clicked, so that next frame we know if clicks are new
            quiz_purpun.wasClicked = quiz_purpun.isClicked and quiz_purpun.status == STARTED
            # *quiz_oran* updates
            
            # if quiz_oran is starting this frame...
            if quiz_oran.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                quiz_oran.frameNStart = frameN  # exact frame index
                quiz_oran.tStart = t  # local t and not account for scr refresh
                quiz_oran.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(quiz_oran, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'quiz_oran.started')
                # update status
                quiz_oran.status = STARTED
                win.callOnFlip(quiz_oran.buttonClock.reset)
                quiz_oran.setAutoDraw(True)
            
            # if quiz_oran is active this frame...
            if quiz_oran.status == STARTED:
                # update params
                pass
                # check whether quiz_oran has been pressed
                if quiz_oran.isClicked:
                    if not quiz_oran.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        quiz_oran.timesOn.append(quiz_oran.buttonClock.getTime())
                        quiz_oran.timesOff.append(quiz_oran.buttonClock.getTime())
                    elif len(quiz_oran.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        quiz_oran.timesOff[-1] = quiz_oran.buttonClock.getTime()
                    if not quiz_oran.wasClicked:
                        # run callback code when quiz_oran is clicked
                        pass
            # take note of whether quiz_oran was clicked, so that next frame we know if clicks are new
            quiz_oran.wasClicked = quiz_oran.isClicked and quiz_oran.status == STARTED
            
            # *vocab_quiz_feedback* updates
            
            # if vocab_quiz_feedback is starting this frame...
            if vocab_quiz_feedback.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                vocab_quiz_feedback.frameNStart = frameN  # exact frame index
                vocab_quiz_feedback.tStart = t  # local t and not account for scr refresh
                vocab_quiz_feedback.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(vocab_quiz_feedback, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'vocab_quiz_feedback.started')
                # update status
                vocab_quiz_feedback.status = STARTED
                vocab_quiz_feedback.setAutoDraw(True)
            
            # if vocab_quiz_feedback is active this frame...
            if vocab_quiz_feedback.status == STARTED:
                # update params
                vocab_quiz_feedback.setText(vocab_feedback, log=False)
            # Run 'Each Frame' code from vocab_quiz_logic
            # Detect a new click while the participant is still answering.
            if vocab_finish_time is None:
            
                for i, (button, response_word) in enumerate(vocab_buttons):
            
                    if button.numClicks > vocab_last_clicks[i]:
            
                        vocab_last_clicks[i] = button.numClicks
                        vocab_attempts += 1
                        vocab_final_response = response_word
            
                        # Preserve the participant's first response.
                        if vocab_attempts == 1:
                            vocab_first_response = response_word
                            vocab_first_correct = (response_word == Word)
                            vocab_first_rt = t
            
                        if response_word == Word:
                            vocab_feedback = "Correct!"
                            vocab_correct_rt = t
            
                            # Keep feedback visible briefly before continuing.
                            vocab_finish_time = t + 0.6
            
                        elif vocab_attempts >= 3:
                            vocab_feedback = (
                                "The correct word is " + Word +
                                ". Click it to continue."
                            )
            
                        else:
                            vocab_feedback = "Not quite, try again."
            
                        break
            
            # End after briefly showing correct feedback.
            elif t >= vocab_finish_time:
                continueRoutine = False
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=vocab_quiz,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                vocab_quiz.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if vocab_quiz.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in vocab_quiz.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "vocab_quiz" ---
        for thisComponent in vocab_quiz.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for vocab_quiz
        vocab_quiz.tStop = globalClock.getTime(format='float')
        vocab_quiz.tStopRefresh = tThisFlipGlobal
        thisExp.addData('vocab_quiz.stopped', vocab_quiz.tStop)
        vocabQuizLoop.addData('quiz_spickle.numClicks', quiz_spickle.numClicks)
        if quiz_spickle.numClicks:
           vocabQuizLoop.addData('quiz_spickle.timesOn', quiz_spickle.timesOn)
           vocabQuizLoop.addData('quiz_spickle.timesOff', quiz_spickle.timesOff)
        else:
           vocabQuizLoop.addData('quiz_spickle.timesOn', "")
           vocabQuizLoop.addData('quiz_spickle.timesOff', "")
        vocabQuizLoop.addData('quiz_smoodle.numClicks', quiz_smoodle.numClicks)
        if quiz_smoodle.numClicks:
           vocabQuizLoop.addData('quiz_smoodle.timesOn', quiz_smoodle.timesOn)
           vocabQuizLoop.addData('quiz_smoodle.timesOff', quiz_smoodle.timesOff)
        else:
           vocabQuizLoop.addData('quiz_smoodle.timesOn', "")
           vocabQuizLoop.addData('quiz_smoodle.timesOff', "")
        vocabQuizLoop.addData('quiz_purpun.numClicks', quiz_purpun.numClicks)
        if quiz_purpun.numClicks:
           vocabQuizLoop.addData('quiz_purpun.timesOn', quiz_purpun.timesOn)
           vocabQuizLoop.addData('quiz_purpun.timesOff', quiz_purpun.timesOff)
        else:
           vocabQuizLoop.addData('quiz_purpun.timesOn', "")
           vocabQuizLoop.addData('quiz_purpun.timesOff', "")
        vocabQuizLoop.addData('quiz_oran.numClicks', quiz_oran.numClicks)
        if quiz_oran.numClicks:
           vocabQuizLoop.addData('quiz_oran.timesOn', quiz_oran.timesOn)
           vocabQuizLoop.addData('quiz_oran.timesOff', quiz_oran.timesOff)
        else:
           vocabQuizLoop.addData('quiz_oran.timesOn', "")
           vocabQuizLoop.addData('quiz_oran.timesOff', "")
        # Run 'End Routine' code from vocab_quiz_logic
        thisExp.addData("vocab_target", Word)
        thisExp.addData("vocab_picture", Picture)
        
        thisExp.addData(
            "vocab_first_response",
            vocab_first_response
        )
        thisExp.addData(
            "vocab_first_correct",
            vocab_first_correct
        )
        thisExp.addData(
            "vocab_first_rt",
            vocab_first_rt
        )
        
        thisExp.addData(
            "vocab_attempts",
            vocab_attempts
        )
        thisExp.addData(
            "vocab_errors",
            vocab_attempts - 1
        )
        thisExp.addData(
            "vocab_final_response",
            vocab_final_response
        )
        thisExp.addData(
            "vocab_correct_rt",
            vocab_correct_rt
        )
        # the Routine "vocab_quiz" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        # mark thisVocabQuizLoop as finished
        if hasattr(thisVocabQuizLoop, 'status'):
            thisVocabQuizLoop.status = FINISHED
        # if awaiting a pause, pause now
        if vocabQuizLoop.status == PAUSED:
            thisExp.status = PAUSED
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[globalClock], 
            )
            # once done pausing, restore running status
            vocabQuizLoop.status = STARTED
        thisExp.nextEntry()
        
    # completed 1 repeats of 'vocabQuizLoop'
    vocabQuizLoop.status = FINISHED
    
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    # --- Prepare to start Routine "instructions_exposure" ---
    # create an object to store info about Routine instructions_exposure
    instructions_exposure = data.Routine(
        name='instructions_exposure',
        components=[instructions_text_p1, start_exposure_p1],
    )
    instructions_exposure.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # reset start_exposure_p1 to account for continued clicks & clear times on/off
    start_exposure_p1.reset()
    # store start times for instructions_exposure
    instructions_exposure.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    instructions_exposure.tStart = globalClock.getTime(format='float')
    instructions_exposure.status = STARTED
    thisExp.addData('instructions_exposure.started', instructions_exposure.tStart)
    instructions_exposure.maxDuration = None
    # keep track of which components have finished
    instructions_exposureComponents = instructions_exposure.components
    for thisComponent in instructions_exposure.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "instructions_exposure" ---
    thisExp.currentRoutine = instructions_exposure
    instructions_exposure.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *instructions_text_p1* updates
        
        # if instructions_text_p1 is starting this frame...
        if instructions_text_p1.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            instructions_text_p1.frameNStart = frameN  # exact frame index
            instructions_text_p1.tStart = t  # local t and not account for scr refresh
            instructions_text_p1.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(instructions_text_p1, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'instructions_text_p1.started')
            # update status
            instructions_text_p1.status = STARTED
            instructions_text_p1.setAutoDraw(True)
        
        # if instructions_text_p1 is active this frame...
        if instructions_text_p1.status == STARTED:
            # update params
            pass
        # *start_exposure_p1* updates
        
        # if start_exposure_p1 is starting this frame...
        if start_exposure_p1.status == NOT_STARTED and tThisFlip >= 3-frameTolerance:
            # keep track of start time/frame for later
            start_exposure_p1.frameNStart = frameN  # exact frame index
            start_exposure_p1.tStart = t  # local t and not account for scr refresh
            start_exposure_p1.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(start_exposure_p1, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'start_exposure_p1.started')
            # update status
            start_exposure_p1.status = STARTED
            win.callOnFlip(start_exposure_p1.buttonClock.reset)
            start_exposure_p1.setAutoDraw(True)
        
        # if start_exposure_p1 is active this frame...
        if start_exposure_p1.status == STARTED:
            # update params
            pass
            # check whether start_exposure_p1 has been pressed
            if start_exposure_p1.isClicked:
                if not start_exposure_p1.wasClicked:
                    # if this is a new click, store time of first click and clicked until
                    start_exposure_p1.timesOn.append(routineTimer.getTime())
                    start_exposure_p1.timesOff.append(routineTimer.getTime())
                elif len(start_exposure_p1.timesOff):
                    # if click is continuing from last frame, update time of clicked until
                    start_exposure_p1.timesOff[-1] = routineTimer.getTime()
                if not start_exposure_p1.wasClicked:
                    # end routine when start_exposure_p1 is clicked
                    continueRoutine = False
                if not start_exposure_p1.wasClicked:
                    # run callback code when start_exposure_p1 is clicked
                    pass
        # take note of whether start_exposure_p1 was clicked, so that next frame we know if clicks are new
        start_exposure_p1.wasClicked = start_exposure_p1.isClicked and start_exposure_p1.status == STARTED
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=instructions_exposure,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            instructions_exposure.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if instructions_exposure.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in instructions_exposure.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "instructions_exposure" ---
    for thisComponent in instructions_exposure.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for instructions_exposure
    instructions_exposure.tStop = globalClock.getTime(format='float')
    instructions_exposure.tStopRefresh = tThisFlipGlobal
    thisExp.addData('instructions_exposure.stopped', instructions_exposure.tStop)
    thisExp.addData('start_exposure_p1.numClicks', start_exposure_p1.numClicks)
    if start_exposure_p1.numClicks:
       thisExp.addData('start_exposure_p1.timesOn', start_exposure_p1.timesOn[0])
       thisExp.addData('start_exposure_p1.timesOff', start_exposure_p1.timesOff[0])
    else:
       thisExp.addData('start_exposure_p1.timesOn', "")
       thisExp.addData('start_exposure_p1.timesOff', "")
    thisExp.nextEntry()
    # the Routine "instructions_exposure" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # set up handler to look after randomisation of conditions etc
    Phase1_exp_pt1 = data.TrialHandler2(
        name='Phase1_exp_pt1',
        nReps=1, 
        method='sequential', 
        extraInfo=expInfo, 
        originPath=-1, 
        trialList=data.importConditions(phase1_conditions), 
        seed=None, 
        isTrials=True, 
    )
    thisExp.addLoop(Phase1_exp_pt1)  # add the loop to the experiment
    thisPhase1_exp_pt1 = Phase1_exp_pt1.trialList[0]  # so we can initialise stimuli with some values
    # abbreviate parameter names if possible (e.g. rgb = thisPhase1_exp_pt1.rgb)
    if thisPhase1_exp_pt1 != None:
        for paramName in thisPhase1_exp_pt1:
            globals()[paramName] = thisPhase1_exp_pt1[paramName]
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    for thisPhase1_exp_pt1 in Phase1_exp_pt1:
        Phase1_exp_pt1.status = STARTED
        if hasattr(thisPhase1_exp_pt1, 'status'):
            thisPhase1_exp_pt1.status = STARTED
        currentLoop = Phase1_exp_pt1
        thisExp.timestampOnFlip(win, 'thisRow.t', format=globalClock.format)
        if thisSession is not None:
            # if running in a Session with a Liaison client, send data up to now
            thisSession.sendExperimentData()
        # abbreviate parameter names if possible (e.g. rgb = thisPhase1_exp_pt1.rgb)
        if thisPhase1_exp_pt1 != None:
            for paramName in thisPhase1_exp_pt1:
                globals()[paramName] = thisPhase1_exp_pt1[paramName]
        
        # --- Prepare to start Routine "fix_cross" ---
        # create an object to store info about Routine fix_cross
        fix_cross = data.Routine(
            name='fix_cross',
            components=[fixation],
        )
        fix_cross.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from reset_participant_response
        participant_response = ""
        # store start times for fix_cross
        fix_cross.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        fix_cross.tStart = globalClock.getTime(format='float')
        fix_cross.status = STARTED
        thisExp.addData('fix_cross.started', fix_cross.tStart)
        fix_cross.maxDuration = None
        # keep track of which components have finished
        fix_crossComponents = fix_cross.components
        for thisComponent in fix_cross.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "fix_cross" ---
        thisExp.currentRoutine = fix_cross
        fix_cross.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine and routineTimer.getTime() < 1.0:
            # if trial has changed, end Routine now
            if hasattr(thisPhase1_exp_pt1, 'status') and thisPhase1_exp_pt1.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *fixation* updates
            
            # if fixation is starting this frame...
            if fixation.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                fixation.frameNStart = frameN  # exact frame index
                fixation.tStart = t  # local t and not account for scr refresh
                fixation.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(fixation, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'fixation.started')
                # update status
                fixation.status = STARTED
                fixation.setAutoDraw(True)
            
            # if fixation is active this frame...
            if fixation.status == STARTED:
                # update params
                pass
            
            # if fixation is stopping this frame...
            if fixation.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > fixation.tStartRefresh + 1.0-frameTolerance:
                    # keep track of stop time/frame for later
                    fixation.tStop = t  # not accounting for scr refresh
                    fixation.tStopRefresh = tThisFlipGlobal  # on global time
                    fixation.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'fixation.stopped')
                    # update status
                    fixation.status = FINISHED
                    fixation.setAutoDraw(False)
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=fix_cross,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                fix_cross.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if fix_cross.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in fix_cross.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "fix_cross" ---
        for thisComponent in fix_cross.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for fix_cross
        fix_cross.tStop = globalClock.getTime(format='float')
        fix_cross.tStopRefresh = tThisFlipGlobal
        thisExp.addData('fix_cross.stopped', fix_cross.tStop)
        # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
        if fix_cross.maxDurationReached:
            routineTimer.addTime(-fix_cross.maxDuration)
        elif fix_cross.forceEnded:
            routineTimer.reset()
        else:
            routineTimer.addTime(-1.000000)
        
        # --- Prepare to start Routine "passiveExposureRoutine" ---
        # create an object to store info about Routine passiveExposureRoutine
        passiveExposureRoutine = data.Routine(
            name='passiveExposureRoutine',
            components=[mp4_passive_p1, sentence_passive_p1, continue_passive_p1],
        )
        passiveExposureRoutine.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from route_passive_p1
        if trial_type != "exposure":
            continueRoutine = False
        mp4_passive_p1.setMovie(filename)
        sentence_passive_p1.setText(target_sentence)
        # reset continue_passive_p1 to account for continued clicks & clear times on/off
        continue_passive_p1.reset()
        # store start times for passiveExposureRoutine
        passiveExposureRoutine.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        passiveExposureRoutine.tStart = globalClock.getTime(format='float')
        passiveExposureRoutine.status = STARTED
        thisExp.addData('passiveExposureRoutine.started', passiveExposureRoutine.tStart)
        passiveExposureRoutine.maxDuration = None
        # keep track of which components have finished
        passiveExposureRoutineComponents = passiveExposureRoutine.components
        for thisComponent in passiveExposureRoutine.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "passiveExposureRoutine" ---
        thisExp.currentRoutine = passiveExposureRoutine
        passiveExposureRoutine.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisPhase1_exp_pt1, 'status') and thisPhase1_exp_pt1.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            # Run 'Each Frame' code from route_passive_p1
            if trial_type != "exposure":
                continueRoutine = False
            
            # *mp4_passive_p1* updates
            
            # if mp4_passive_p1 is starting this frame...
            if mp4_passive_p1.status == NOT_STARTED and trial_type == "exposure":
                # keep track of start time/frame for later
                mp4_passive_p1.frameNStart = frameN  # exact frame index
                mp4_passive_p1.tStart = t  # local t and not account for scr refresh
                mp4_passive_p1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(mp4_passive_p1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'mp4_passive_p1.started')
                # update status
                mp4_passive_p1.status = STARTED
                mp4_passive_p1.setAutoDraw(True)
                mp4_passive_p1.play()
            
            # if mp4_passive_p1 is stopping this frame...
            if mp4_passive_p1.status == STARTED:
                if bool(False) or mp4_passive_p1.isFinished:
                    # keep track of stop time/frame for later
                    mp4_passive_p1.tStop = t  # not accounting for scr refresh
                    mp4_passive_p1.tStopRefresh = tThisFlipGlobal  # on global time
                    mp4_passive_p1.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'mp4_passive_p1.stopped')
                    # update status
                    mp4_passive_p1.status = FINISHED
                    mp4_passive_p1.setAutoDraw(False)
            
            # *sentence_passive_p1* updates
            
            # if sentence_passive_p1 is starting this frame...
            if sentence_passive_p1.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                sentence_passive_p1.frameNStart = frameN  # exact frame index
                sentence_passive_p1.tStart = t  # local t and not account for scr refresh
                sentence_passive_p1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(sentence_passive_p1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'sentence_passive_p1.started')
                # update status
                sentence_passive_p1.status = STARTED
                sentence_passive_p1.setAutoDraw(True)
            
            # if sentence_passive_p1 is active this frame...
            if sentence_passive_p1.status == STARTED:
                # update params
                pass
            # *continue_passive_p1* updates
            
            # if continue_passive_p1 is starting this frame...
            if continue_passive_p1.status == NOT_STARTED and tThisFlip >= 1-frameTolerance:
                # keep track of start time/frame for later
                continue_passive_p1.frameNStart = frameN  # exact frame index
                continue_passive_p1.tStart = t  # local t and not account for scr refresh
                continue_passive_p1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(continue_passive_p1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'continue_passive_p1.started')
                # update status
                continue_passive_p1.status = STARTED
                win.callOnFlip(continue_passive_p1.buttonClock.reset)
                continue_passive_p1.setAutoDraw(True)
            
            # if continue_passive_p1 is active this frame...
            if continue_passive_p1.status == STARTED:
                # update params
                pass
                # check whether continue_passive_p1 has been pressed
                if continue_passive_p1.isClicked:
                    if not continue_passive_p1.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        continue_passive_p1.timesOn.append(continue_passive_p1.buttonClock.getTime())
                        continue_passive_p1.timesOff.append(continue_passive_p1.buttonClock.getTime())
                    elif len(continue_passive_p1.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        continue_passive_p1.timesOff[-1] = continue_passive_p1.buttonClock.getTime()
                    if not continue_passive_p1.wasClicked:
                        # end routine when continue_passive_p1 is clicked
                        continueRoutine = False
                    if not continue_passive_p1.wasClicked:
                        # run callback code when continue_passive_p1 is clicked
                        pass
            # take note of whether continue_passive_p1 was clicked, so that next frame we know if clicks are new
            continue_passive_p1.wasClicked = continue_passive_p1.isClicked and continue_passive_p1.status == STARTED
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=passiveExposureRoutine,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                passiveExposureRoutine.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if passiveExposureRoutine.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in passiveExposureRoutine.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "passiveExposureRoutine" ---
        for thisComponent in passiveExposureRoutine.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for passiveExposureRoutine
        passiveExposureRoutine.tStop = globalClock.getTime(format='float')
        passiveExposureRoutine.tStopRefresh = tThisFlipGlobal
        thisExp.addData('passiveExposureRoutine.stopped', passiveExposureRoutine.tStop)
        mp4_passive_p1.setAutoDraw(False)
        mp4_passive_p1.stop()  # ensure movie has stopped at end of Routine
        Phase1_exp_pt1.addData('continue_passive_p1.numClicks', continue_passive_p1.numClicks)
        if continue_passive_p1.numClicks:
           Phase1_exp_pt1.addData('continue_passive_p1.timesOn', continue_passive_p1.timesOn[0])
           Phase1_exp_pt1.addData('continue_passive_p1.timesOff', continue_passive_p1.timesOff[0])
        else:
           Phase1_exp_pt1.addData('continue_passive_p1.timesOn', "")
           Phase1_exp_pt1.addData('continue_passive_p1.timesOff', "")
        # the Routine "passiveExposureRoutine" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "chooseSentenceRoutine_Attention" ---
        # create an object to store info about Routine chooseSentenceRoutine_Attention
        chooseSentenceRoutine_Attention = data.Routine(
            name='chooseSentenceRoutine_Attention',
            components=[mp4_choose_p1, choose_prompt_p1, choose_left_p1, choose_right_p1],
        )
        chooseSentenceRoutine_Attention.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from route_choose_p1
        if trial_type != "choose":
            continueRoutine = False
        mp4_choose_p1.setMovie(filename)
        choose_left_p1.setText(left_sentence)
        # reset choose_left_p1 to account for continued clicks & clear times on/off
        choose_left_p1.reset()
        choose_right_p1.setText(right_sentence)
        # reset choose_right_p1 to account for continued clicks & clear times on/off
        choose_right_p1.reset()
        # Run 'Begin Routine' code from restore_choose_labels_p1
        choose_left_p1.setText(left_sentence)
        choose_right_p1.setText(right_sentence)
        # store start times for chooseSentenceRoutine_Attention
        chooseSentenceRoutine_Attention.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        chooseSentenceRoutine_Attention.tStart = globalClock.getTime(format='float')
        chooseSentenceRoutine_Attention.status = STARTED
        thisExp.addData('chooseSentenceRoutine_Attention.started', chooseSentenceRoutine_Attention.tStart)
        chooseSentenceRoutine_Attention.maxDuration = None
        # keep track of which components have finished
        chooseSentenceRoutine_AttentionComponents = chooseSentenceRoutine_Attention.components
        for thisComponent in chooseSentenceRoutine_Attention.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "chooseSentenceRoutine_Attention" ---
        thisExp.currentRoutine = chooseSentenceRoutine_Attention
        chooseSentenceRoutine_Attention.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisPhase1_exp_pt1, 'status') and thisPhase1_exp_pt1.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            # Run 'Each Frame' code from route_choose_p1
            if trial_type != "choose":
                continueRoutine = False
            
            # *mp4_choose_p1* updates
            
            # if mp4_choose_p1 is starting this frame...
            if mp4_choose_p1.status == NOT_STARTED and trial_type == "choose":
                # keep track of start time/frame for later
                mp4_choose_p1.frameNStart = frameN  # exact frame index
                mp4_choose_p1.tStart = t  # local t and not account for scr refresh
                mp4_choose_p1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(mp4_choose_p1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'mp4_choose_p1.started')
                # update status
                mp4_choose_p1.status = STARTED
                mp4_choose_p1.setAutoDraw(True)
                mp4_choose_p1.play()
            
            # if mp4_choose_p1 is stopping this frame...
            if mp4_choose_p1.status == STARTED:
                if bool(False) or mp4_choose_p1.isFinished:
                    # keep track of stop time/frame for later
                    mp4_choose_p1.tStop = t  # not accounting for scr refresh
                    mp4_choose_p1.tStopRefresh = tThisFlipGlobal  # on global time
                    mp4_choose_p1.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'mp4_choose_p1.stopped')
                    # update status
                    mp4_choose_p1.status = FINISHED
                    mp4_choose_p1.setAutoDraw(False)
            
            # *choose_prompt_p1* updates
            
            # if choose_prompt_p1 is starting this frame...
            if choose_prompt_p1.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                choose_prompt_p1.frameNStart = frameN  # exact frame index
                choose_prompt_p1.tStart = t  # local t and not account for scr refresh
                choose_prompt_p1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(choose_prompt_p1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'choose_prompt_p1.started')
                # update status
                choose_prompt_p1.status = STARTED
                choose_prompt_p1.setAutoDraw(True)
            
            # if choose_prompt_p1 is active this frame...
            if choose_prompt_p1.status == STARTED:
                # update params
                pass
            # *choose_left_p1* updates
            
            # if choose_left_p1 is starting this frame...
            if choose_left_p1.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                choose_left_p1.frameNStart = frameN  # exact frame index
                choose_left_p1.tStart = t  # local t and not account for scr refresh
                choose_left_p1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(choose_left_p1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'choose_left_p1.started')
                # update status
                choose_left_p1.status = STARTED
                win.callOnFlip(choose_left_p1.buttonClock.reset)
                choose_left_p1.setAutoDraw(True)
            
            # if choose_left_p1 is active this frame...
            if choose_left_p1.status == STARTED:
                # update params
                pass
                # check whether choose_left_p1 has been pressed
                if choose_left_p1.isClicked:
                    if not choose_left_p1.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        choose_left_p1.timesOn.append(choose_left_p1.buttonClock.getTime())
                        choose_left_p1.timesOff.append(choose_left_p1.buttonClock.getTime())
                    elif len(choose_left_p1.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        choose_left_p1.timesOff[-1] = choose_left_p1.buttonClock.getTime()
                    if not choose_left_p1.wasClicked:
                        # end routine when choose_left_p1 is clicked
                        continueRoutine = False
                    if not choose_left_p1.wasClicked:
                        # run callback code when choose_left_p1 is clicked
                        participant_response = "left"
            # take note of whether choose_left_p1 was clicked, so that next frame we know if clicks are new
            choose_left_p1.wasClicked = choose_left_p1.isClicked and choose_left_p1.status == STARTED
            # *choose_right_p1* updates
            
            # if choose_right_p1 is starting this frame...
            if choose_right_p1.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                choose_right_p1.frameNStart = frameN  # exact frame index
                choose_right_p1.tStart = t  # local t and not account for scr refresh
                choose_right_p1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(choose_right_p1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'choose_right_p1.started')
                # update status
                choose_right_p1.status = STARTED
                win.callOnFlip(choose_right_p1.buttonClock.reset)
                choose_right_p1.setAutoDraw(True)
            
            # if choose_right_p1 is active this frame...
            if choose_right_p1.status == STARTED:
                # update params
                pass
                # check whether choose_right_p1 has been pressed
                if choose_right_p1.isClicked:
                    if not choose_right_p1.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        choose_right_p1.timesOn.append(choose_right_p1.buttonClock.getTime())
                        choose_right_p1.timesOff.append(choose_right_p1.buttonClock.getTime())
                    elif len(choose_right_p1.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        choose_right_p1.timesOff[-1] = choose_right_p1.buttonClock.getTime()
                    if not choose_right_p1.wasClicked:
                        # end routine when choose_right_p1 is clicked
                        continueRoutine = False
                    if not choose_right_p1.wasClicked:
                        # run callback code when choose_right_p1 is clicked
                        participant_response = "right"
            # take note of whether choose_right_p1 was clicked, so that next frame we know if clicks are new
            choose_right_p1.wasClicked = choose_right_p1.isClicked and choose_right_p1.status == STARTED
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=chooseSentenceRoutine_Attention,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                chooseSentenceRoutine_Attention.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if chooseSentenceRoutine_Attention.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in chooseSentenceRoutine_Attention.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "chooseSentenceRoutine_Attention" ---
        for thisComponent in chooseSentenceRoutine_Attention.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for chooseSentenceRoutine_Attention
        chooseSentenceRoutine_Attention.tStop = globalClock.getTime(format='float')
        chooseSentenceRoutine_Attention.tStopRefresh = tThisFlipGlobal
        thisExp.addData('chooseSentenceRoutine_Attention.stopped', chooseSentenceRoutine_Attention.tStop)
        mp4_choose_p1.setAutoDraw(False)
        mp4_choose_p1.stop()  # ensure movie has stopped at end of Routine
        Phase1_exp_pt1.addData('choose_left_p1.numClicks', choose_left_p1.numClicks)
        if choose_left_p1.numClicks:
           Phase1_exp_pt1.addData('choose_left_p1.timesOn', choose_left_p1.timesOn[0])
           Phase1_exp_pt1.addData('choose_left_p1.timesOff', choose_left_p1.timesOff[0])
        else:
           Phase1_exp_pt1.addData('choose_left_p1.timesOn', "")
           Phase1_exp_pt1.addData('choose_left_p1.timesOff', "")
        Phase1_exp_pt1.addData('choose_right_p1.numClicks', choose_right_p1.numClicks)
        if choose_right_p1.numClicks:
           Phase1_exp_pt1.addData('choose_right_p1.timesOn', choose_right_p1.timesOn[0])
           Phase1_exp_pt1.addData('choose_right_p1.timesOff', choose_right_p1.timesOff[0])
        else:
           Phase1_exp_pt1.addData('choose_right_p1.timesOn', "")
           Phase1_exp_pt1.addData('choose_right_p1.timesOff', "")
        # the Routine "chooseSentenceRoutine_Attention" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "matchRoutine_Evaluation" ---
        # create an object to store info about Routine matchRoutine_Evaluation
        matchRoutine_Evaluation = data.Routine(
            name='matchRoutine_Evaluation',
            components=[mp4_match_p1, match_prompt_p1, sentence_match_p1, match_yes_p1, match_no_p1],
        )
        matchRoutine_Evaluation.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from route_match_p1
        if trial_type != "match":
            continueRoutine = False
        mp4_match_p1.setMovie(filename)
        sentence_match_p1.setText(presented_sentence)
        # reset match_yes_p1 to account for continued clicks & clear times on/off
        match_yes_p1.reset()
        # reset match_no_p1 to account for continued clicks & clear times on/off
        match_no_p1.reset()
        # store start times for matchRoutine_Evaluation
        matchRoutine_Evaluation.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        matchRoutine_Evaluation.tStart = globalClock.getTime(format='float')
        matchRoutine_Evaluation.status = STARTED
        thisExp.addData('matchRoutine_Evaluation.started', matchRoutine_Evaluation.tStart)
        matchRoutine_Evaluation.maxDuration = None
        # keep track of which components have finished
        matchRoutine_EvaluationComponents = matchRoutine_Evaluation.components
        for thisComponent in matchRoutine_Evaluation.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "matchRoutine_Evaluation" ---
        thisExp.currentRoutine = matchRoutine_Evaluation
        matchRoutine_Evaluation.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisPhase1_exp_pt1, 'status') and thisPhase1_exp_pt1.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            # Run 'Each Frame' code from route_match_p1
            if trial_type != "match":
                continueRoutine = False
            
            # *mp4_match_p1* updates
            
            # if mp4_match_p1 is starting this frame...
            if mp4_match_p1.status == NOT_STARTED and trial_type == "match":
                # keep track of start time/frame for later
                mp4_match_p1.frameNStart = frameN  # exact frame index
                mp4_match_p1.tStart = t  # local t and not account for scr refresh
                mp4_match_p1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(mp4_match_p1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'mp4_match_p1.started')
                # update status
                mp4_match_p1.status = STARTED
                mp4_match_p1.setAutoDraw(True)
                mp4_match_p1.play()
            
            # if mp4_match_p1 is stopping this frame...
            if mp4_match_p1.status == STARTED:
                if bool(False) or mp4_match_p1.isFinished:
                    # keep track of stop time/frame for later
                    mp4_match_p1.tStop = t  # not accounting for scr refresh
                    mp4_match_p1.tStopRefresh = tThisFlipGlobal  # on global time
                    mp4_match_p1.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'mp4_match_p1.stopped')
                    # update status
                    mp4_match_p1.status = FINISHED
                    mp4_match_p1.setAutoDraw(False)
            
            # *match_prompt_p1* updates
            
            # if match_prompt_p1 is starting this frame...
            if match_prompt_p1.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                match_prompt_p1.frameNStart = frameN  # exact frame index
                match_prompt_p1.tStart = t  # local t and not account for scr refresh
                match_prompt_p1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(match_prompt_p1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'match_prompt_p1.started')
                # update status
                match_prompt_p1.status = STARTED
                match_prompt_p1.setAutoDraw(True)
            
            # if match_prompt_p1 is active this frame...
            if match_prompt_p1.status == STARTED:
                # update params
                pass
            
            # *sentence_match_p1* updates
            
            # if sentence_match_p1 is starting this frame...
            if sentence_match_p1.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                sentence_match_p1.frameNStart = frameN  # exact frame index
                sentence_match_p1.tStart = t  # local t and not account for scr refresh
                sentence_match_p1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(sentence_match_p1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'sentence_match_p1.started')
                # update status
                sentence_match_p1.status = STARTED
                sentence_match_p1.setAutoDraw(True)
            
            # if sentence_match_p1 is active this frame...
            if sentence_match_p1.status == STARTED:
                # update params
                pass
            # *match_yes_p1* updates
            
            # if match_yes_p1 is starting this frame...
            if match_yes_p1.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                match_yes_p1.frameNStart = frameN  # exact frame index
                match_yes_p1.tStart = t  # local t and not account for scr refresh
                match_yes_p1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(match_yes_p1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'match_yes_p1.started')
                # update status
                match_yes_p1.status = STARTED
                win.callOnFlip(match_yes_p1.buttonClock.reset)
                match_yes_p1.setAutoDraw(True)
            
            # if match_yes_p1 is active this frame...
            if match_yes_p1.status == STARTED:
                # update params
                pass
                # check whether match_yes_p1 has been pressed
                if match_yes_p1.isClicked:
                    if not match_yes_p1.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        match_yes_p1.timesOn.append(match_yes_p1.buttonClock.getTime())
                        match_yes_p1.timesOff.append(match_yes_p1.buttonClock.getTime())
                    elif len(match_yes_p1.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        match_yes_p1.timesOff[-1] = match_yes_p1.buttonClock.getTime()
                    if not match_yes_p1.wasClicked:
                        # end routine when match_yes_p1 is clicked
                        continueRoutine = False
                    if not match_yes_p1.wasClicked:
                        # run callback code when match_yes_p1 is clicked
                        participant_response = "yes"
            # take note of whether match_yes_p1 was clicked, so that next frame we know if clicks are new
            match_yes_p1.wasClicked = match_yes_p1.isClicked and match_yes_p1.status == STARTED
            # *match_no_p1* updates
            
            # if match_no_p1 is starting this frame...
            if match_no_p1.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                match_no_p1.frameNStart = frameN  # exact frame index
                match_no_p1.tStart = t  # local t and not account for scr refresh
                match_no_p1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(match_no_p1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'match_no_p1.started')
                # update status
                match_no_p1.status = STARTED
                win.callOnFlip(match_no_p1.buttonClock.reset)
                match_no_p1.setAutoDraw(True)
            
            # if match_no_p1 is active this frame...
            if match_no_p1.status == STARTED:
                # update params
                pass
                # check whether match_no_p1 has been pressed
                if match_no_p1.isClicked:
                    if not match_no_p1.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        match_no_p1.timesOn.append(match_no_p1.buttonClock.getTime())
                        match_no_p1.timesOff.append(match_no_p1.buttonClock.getTime())
                    elif len(match_no_p1.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        match_no_p1.timesOff[-1] = match_no_p1.buttonClock.getTime()
                    if not match_no_p1.wasClicked:
                        # end routine when match_no_p1 is clicked
                        continueRoutine = False
                    if not match_no_p1.wasClicked:
                        # run callback code when match_no_p1 is clicked
                        participant_response = "no"
            # take note of whether match_no_p1 was clicked, so that next frame we know if clicks are new
            match_no_p1.wasClicked = match_no_p1.isClicked and match_no_p1.status == STARTED
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=matchRoutine_Evaluation,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                matchRoutine_Evaluation.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if matchRoutine_Evaluation.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in matchRoutine_Evaluation.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "matchRoutine_Evaluation" ---
        for thisComponent in matchRoutine_Evaluation.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for matchRoutine_Evaluation
        matchRoutine_Evaluation.tStop = globalClock.getTime(format='float')
        matchRoutine_Evaluation.tStopRefresh = tThisFlipGlobal
        thisExp.addData('matchRoutine_Evaluation.stopped', matchRoutine_Evaluation.tStop)
        mp4_match_p1.setAutoDraw(False)
        mp4_match_p1.stop()  # ensure movie has stopped at end of Routine
        Phase1_exp_pt1.addData('match_yes_p1.numClicks', match_yes_p1.numClicks)
        if match_yes_p1.numClicks:
           Phase1_exp_pt1.addData('match_yes_p1.timesOn', match_yes_p1.timesOn[0])
           Phase1_exp_pt1.addData('match_yes_p1.timesOff', match_yes_p1.timesOff[0])
        else:
           Phase1_exp_pt1.addData('match_yes_p1.timesOn', "")
           Phase1_exp_pt1.addData('match_yes_p1.timesOff', "")
        Phase1_exp_pt1.addData('match_no_p1.numClicks', match_no_p1.numClicks)
        if match_no_p1.numClicks:
           Phase1_exp_pt1.addData('match_no_p1.timesOn', match_no_p1.timesOn[0])
           Phase1_exp_pt1.addData('match_no_p1.timesOff', match_no_p1.timesOff[0])
        else:
           Phase1_exp_pt1.addData('match_no_p1.timesOn', "")
           Phase1_exp_pt1.addData('match_no_p1.timesOff', "")
        # the Routine "matchRoutine_Evaluation" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "feedback_exposure" ---
        # create an object to store info about Routine feedback_exposure
        feedback_exposure = data.Routine(
            name='feedback_exposure',
            components=[feedback_message],
        )
        feedback_exposure.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from make_feedback
        feedback_text = ""
        feedback_colour = "#FFFFFF"
        response_is_correct = False
        
        if trial_type == "exposure":
            continueRoutine = False
        
        else:
            response_is_correct = (
                str(participant_response).strip().lower()
                ==
                str(correct_response).strip().lower()
            )
        
            if response_is_correct:
                feedback_text = "correct!"
                feedback_colour = "#228B22"
            else:
                feedback_text = "incorrect"
                feedback_colour = "#CC5500"
        
            thisExp.addData(
                "participant_response",
                participant_response
            )
        
            thisExp.addData(
                "response_correct",
                int(response_is_correct)
            )
        feedback_message.setColor(feedback_colour, colorSpace='rgb')
        feedback_message.setText(feedback_text)
        # store start times for feedback_exposure
        feedback_exposure.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        feedback_exposure.tStart = globalClock.getTime(format='float')
        feedback_exposure.status = STARTED
        thisExp.addData('feedback_exposure.started', feedback_exposure.tStart)
        feedback_exposure.maxDuration = None
        # keep track of which components have finished
        feedback_exposureComponents = feedback_exposure.components
        for thisComponent in feedback_exposure.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "feedback_exposure" ---
        thisExp.currentRoutine = feedback_exposure
        feedback_exposure.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine and routineTimer.getTime() < 0.75:
            # if trial has changed, end Routine now
            if hasattr(thisPhase1_exp_pt1, 'status') and thisPhase1_exp_pt1.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *feedback_message* updates
            
            # if feedback_message is starting this frame...
            if feedback_message.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                feedback_message.frameNStart = frameN  # exact frame index
                feedback_message.tStart = t  # local t and not account for scr refresh
                feedback_message.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(feedback_message, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'feedback_message.started')
                # update status
                feedback_message.status = STARTED
                feedback_message.setAutoDraw(True)
            
            # if feedback_message is active this frame...
            if feedback_message.status == STARTED:
                # update params
                pass
            
            # if feedback_message is stopping this frame...
            if feedback_message.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > feedback_message.tStartRefresh + 0.75-frameTolerance:
                    # keep track of stop time/frame for later
                    feedback_message.tStop = t  # not accounting for scr refresh
                    feedback_message.tStopRefresh = tThisFlipGlobal  # on global time
                    feedback_message.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'feedback_message.stopped')
                    # update status
                    feedback_message.status = FINISHED
                    feedback_message.setAutoDraw(False)
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=feedback_exposure,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                feedback_exposure.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if feedback_exposure.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in feedback_exposure.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "feedback_exposure" ---
        for thisComponent in feedback_exposure.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for feedback_exposure
        feedback_exposure.tStop = globalClock.getTime(format='float')
        feedback_exposure.tStopRefresh = tThisFlipGlobal
        thisExp.addData('feedback_exposure.stopped', feedback_exposure.tStop)
        # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
        if feedback_exposure.maxDurationReached:
            routineTimer.addTime(-feedback_exposure.maxDuration)
        elif feedback_exposure.forceEnded:
            routineTimer.reset()
        else:
            routineTimer.addTime(-0.750000)
        # mark thisPhase1_exp_pt1 as finished
        if hasattr(thisPhase1_exp_pt1, 'status'):
            thisPhase1_exp_pt1.status = FINISHED
        # if awaiting a pause, pause now
        if Phase1_exp_pt1.status == PAUSED:
            thisExp.status = PAUSED
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[globalClock], 
            )
            # once done pausing, restore running status
            Phase1_exp_pt1.status = STARTED
        thisExp.nextEntry()
        
    # completed 1 repeats of 'Phase1_exp_pt1'
    Phase1_exp_pt1.status = FINISHED
    
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    # set up handler to look after randomisation of conditions etc
    Phase2_exp_pt2 = data.TrialHandler2(
        name='Phase2_exp_pt2',
        nReps=1, 
        method='sequential', 
        extraInfo=expInfo, 
        originPath=-1, 
        trialList=data.importConditions(phase2_conditions), 
        seed=None, 
        isTrials=True, 
    )
    thisExp.addLoop(Phase2_exp_pt2)  # add the loop to the experiment
    thisPhase2_exp_pt2 = Phase2_exp_pt2.trialList[0]  # so we can initialise stimuli with some values
    # abbreviate parameter names if possible (e.g. rgb = thisPhase2_exp_pt2.rgb)
    if thisPhase2_exp_pt2 != None:
        for paramName in thisPhase2_exp_pt2:
            globals()[paramName] = thisPhase2_exp_pt2[paramName]
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    for thisPhase2_exp_pt2 in Phase2_exp_pt2:
        Phase2_exp_pt2.status = STARTED
        if hasattr(thisPhase2_exp_pt2, 'status'):
            thisPhase2_exp_pt2.status = STARTED
        currentLoop = Phase2_exp_pt2
        thisExp.timestampOnFlip(win, 'thisRow.t', format=globalClock.format)
        if thisSession is not None:
            # if running in a Session with a Liaison client, send data up to now
            thisSession.sendExperimentData()
        # abbreviate parameter names if possible (e.g. rgb = thisPhase2_exp_pt2.rgb)
        if thisPhase2_exp_pt2 != None:
            for paramName in thisPhase2_exp_pt2:
                globals()[paramName] = thisPhase2_exp_pt2[paramName]
        
        # --- Prepare to start Routine "fix_cross" ---
        # create an object to store info about Routine fix_cross
        fix_cross = data.Routine(
            name='fix_cross',
            components=[fixation],
        )
        fix_cross.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from reset_participant_response
        participant_response = ""
        # store start times for fix_cross
        fix_cross.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        fix_cross.tStart = globalClock.getTime(format='float')
        fix_cross.status = STARTED
        thisExp.addData('fix_cross.started', fix_cross.tStart)
        fix_cross.maxDuration = None
        # keep track of which components have finished
        fix_crossComponents = fix_cross.components
        for thisComponent in fix_cross.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "fix_cross" ---
        thisExp.currentRoutine = fix_cross
        fix_cross.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine and routineTimer.getTime() < 1.0:
            # if trial has changed, end Routine now
            if hasattr(thisPhase2_exp_pt2, 'status') and thisPhase2_exp_pt2.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *fixation* updates
            
            # if fixation is starting this frame...
            if fixation.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                fixation.frameNStart = frameN  # exact frame index
                fixation.tStart = t  # local t and not account for scr refresh
                fixation.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(fixation, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'fixation.started')
                # update status
                fixation.status = STARTED
                fixation.setAutoDraw(True)
            
            # if fixation is active this frame...
            if fixation.status == STARTED:
                # update params
                pass
            
            # if fixation is stopping this frame...
            if fixation.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > fixation.tStartRefresh + 1.0-frameTolerance:
                    # keep track of stop time/frame for later
                    fixation.tStop = t  # not accounting for scr refresh
                    fixation.tStopRefresh = tThisFlipGlobal  # on global time
                    fixation.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'fixation.stopped')
                    # update status
                    fixation.status = FINISHED
                    fixation.setAutoDraw(False)
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=fix_cross,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                fix_cross.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if fix_cross.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in fix_cross.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "fix_cross" ---
        for thisComponent in fix_cross.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for fix_cross
        fix_cross.tStop = globalClock.getTime(format='float')
        fix_cross.tStopRefresh = tThisFlipGlobal
        thisExp.addData('fix_cross.stopped', fix_cross.tStop)
        # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
        if fix_cross.maxDurationReached:
            routineTimer.addTime(-fix_cross.maxDuration)
        elif fix_cross.forceEnded:
            routineTimer.reset()
        else:
            routineTimer.addTime(-1.000000)
        
        # --- Prepare to start Routine "passiveExposureRoutine2" ---
        # create an object to store info about Routine passiveExposureRoutine2
        passiveExposureRoutine2 = data.Routine(
            name='passiveExposureRoutine2',
            components=[mp4_passive_p2, sentence_passive_p2, continue_passive_p2],
        )
        passiveExposureRoutine2.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from route_passive_p2
        if trial_type != "exposure":
            continueRoutine = False
        mp4_passive_p2.setMovie(filename)
        sentence_passive_p2.setText(target_sentence)
        # reset continue_passive_p2 to account for continued clicks & clear times on/off
        continue_passive_p2.reset()
        # store start times for passiveExposureRoutine2
        passiveExposureRoutine2.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        passiveExposureRoutine2.tStart = globalClock.getTime(format='float')
        passiveExposureRoutine2.status = STARTED
        thisExp.addData('passiveExposureRoutine2.started', passiveExposureRoutine2.tStart)
        passiveExposureRoutine2.maxDuration = None
        # keep track of which components have finished
        passiveExposureRoutine2Components = passiveExposureRoutine2.components
        for thisComponent in passiveExposureRoutine2.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "passiveExposureRoutine2" ---
        thisExp.currentRoutine = passiveExposureRoutine2
        passiveExposureRoutine2.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisPhase2_exp_pt2, 'status') and thisPhase2_exp_pt2.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            # Run 'Each Frame' code from route_passive_p2
            if trial_type != "exposure":
                continueRoutine = False
            
            # *mp4_passive_p2* updates
            
            # if mp4_passive_p2 is starting this frame...
            if mp4_passive_p2.status == NOT_STARTED and trial_type == "exposure":
                # keep track of start time/frame for later
                mp4_passive_p2.frameNStart = frameN  # exact frame index
                mp4_passive_p2.tStart = t  # local t and not account for scr refresh
                mp4_passive_p2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(mp4_passive_p2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'mp4_passive_p2.started')
                # update status
                mp4_passive_p2.status = STARTED
                mp4_passive_p2.setAutoDraw(True)
                mp4_passive_p2.play()
            
            # if mp4_passive_p2 is stopping this frame...
            if mp4_passive_p2.status == STARTED:
                if bool(False) or mp4_passive_p2.isFinished:
                    # keep track of stop time/frame for later
                    mp4_passive_p2.tStop = t  # not accounting for scr refresh
                    mp4_passive_p2.tStopRefresh = tThisFlipGlobal  # on global time
                    mp4_passive_p2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'mp4_passive_p2.stopped')
                    # update status
                    mp4_passive_p2.status = FINISHED
                    mp4_passive_p2.setAutoDraw(False)
            
            # *sentence_passive_p2* updates
            
            # if sentence_passive_p2 is starting this frame...
            if sentence_passive_p2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                sentence_passive_p2.frameNStart = frameN  # exact frame index
                sentence_passive_p2.tStart = t  # local t and not account for scr refresh
                sentence_passive_p2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(sentence_passive_p2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'sentence_passive_p2.started')
                # update status
                sentence_passive_p2.status = STARTED
                sentence_passive_p2.setAutoDraw(True)
            
            # if sentence_passive_p2 is active this frame...
            if sentence_passive_p2.status == STARTED:
                # update params
                pass
            # *continue_passive_p2* updates
            
            # if continue_passive_p2 is starting this frame...
            if continue_passive_p2.status == NOT_STARTED and tThisFlip >= 1-frameTolerance:
                # keep track of start time/frame for later
                continue_passive_p2.frameNStart = frameN  # exact frame index
                continue_passive_p2.tStart = t  # local t and not account for scr refresh
                continue_passive_p2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(continue_passive_p2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'continue_passive_p2.started')
                # update status
                continue_passive_p2.status = STARTED
                win.callOnFlip(continue_passive_p2.buttonClock.reset)
                continue_passive_p2.setAutoDraw(True)
            
            # if continue_passive_p2 is active this frame...
            if continue_passive_p2.status == STARTED:
                # update params
                pass
                # check whether continue_passive_p2 has been pressed
                if continue_passive_p2.isClicked:
                    if not continue_passive_p2.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        continue_passive_p2.timesOn.append(continue_passive_p2.buttonClock.getTime())
                        continue_passive_p2.timesOff.append(continue_passive_p2.buttonClock.getTime())
                    elif len(continue_passive_p2.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        continue_passive_p2.timesOff[-1] = continue_passive_p2.buttonClock.getTime()
                    if not continue_passive_p2.wasClicked:
                        # end routine when continue_passive_p2 is clicked
                        continueRoutine = False
                    if not continue_passive_p2.wasClicked:
                        # run callback code when continue_passive_p2 is clicked
                        pass
            # take note of whether continue_passive_p2 was clicked, so that next frame we know if clicks are new
            continue_passive_p2.wasClicked = continue_passive_p2.isClicked and continue_passive_p2.status == STARTED
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=passiveExposureRoutine2,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                passiveExposureRoutine2.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if passiveExposureRoutine2.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in passiveExposureRoutine2.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "passiveExposureRoutine2" ---
        for thisComponent in passiveExposureRoutine2.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for passiveExposureRoutine2
        passiveExposureRoutine2.tStop = globalClock.getTime(format='float')
        passiveExposureRoutine2.tStopRefresh = tThisFlipGlobal
        thisExp.addData('passiveExposureRoutine2.stopped', passiveExposureRoutine2.tStop)
        mp4_passive_p2.setAutoDraw(False)
        mp4_passive_p2.stop()  # ensure movie has stopped at end of Routine
        Phase2_exp_pt2.addData('continue_passive_p2.numClicks', continue_passive_p2.numClicks)
        if continue_passive_p2.numClicks:
           Phase2_exp_pt2.addData('continue_passive_p2.timesOn', continue_passive_p2.timesOn[0])
           Phase2_exp_pt2.addData('continue_passive_p2.timesOff', continue_passive_p2.timesOff[0])
        else:
           Phase2_exp_pt2.addData('continue_passive_p2.timesOn', "")
           Phase2_exp_pt2.addData('continue_passive_p2.timesOff', "")
        # the Routine "passiveExposureRoutine2" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "chooseSentenceRoutine_Attention2" ---
        # create an object to store info about Routine chooseSentenceRoutine_Attention2
        chooseSentenceRoutine_Attention2 = data.Routine(
            name='chooseSentenceRoutine_Attention2',
            components=[mp4_choose_p2, choose_prompt_p2, choose_left_p2, choose_right_p2],
        )
        chooseSentenceRoutine_Attention2.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from route_choose_p2
        if trial_type != "choose":
            continueRoutine = False
        mp4_choose_p2.setMovie(filename)
        choose_left_p2.setText(left_sentence)
        # reset choose_left_p2 to account for continued clicks & clear times on/off
        choose_left_p2.reset()
        choose_right_p2.setText(right_sentence)
        # reset choose_right_p2 to account for continued clicks & clear times on/off
        choose_right_p2.reset()
        # Run 'Begin Routine' code from restore_choose_labels_p2
        choose_left_p2.setText(left_sentence)
        choose_right_p2.setText(right_sentence)
        # store start times for chooseSentenceRoutine_Attention2
        chooseSentenceRoutine_Attention2.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        chooseSentenceRoutine_Attention2.tStart = globalClock.getTime(format='float')
        chooseSentenceRoutine_Attention2.status = STARTED
        thisExp.addData('chooseSentenceRoutine_Attention2.started', chooseSentenceRoutine_Attention2.tStart)
        chooseSentenceRoutine_Attention2.maxDuration = None
        # keep track of which components have finished
        chooseSentenceRoutine_Attention2Components = chooseSentenceRoutine_Attention2.components
        for thisComponent in chooseSentenceRoutine_Attention2.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "chooseSentenceRoutine_Attention2" ---
        thisExp.currentRoutine = chooseSentenceRoutine_Attention2
        chooseSentenceRoutine_Attention2.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisPhase2_exp_pt2, 'status') and thisPhase2_exp_pt2.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            # Run 'Each Frame' code from route_choose_p2
            if trial_type != "choose":
                continueRoutine = False
            
            # *mp4_choose_p2* updates
            
            # if mp4_choose_p2 is starting this frame...
            if mp4_choose_p2.status == NOT_STARTED and trial_type == "choose":
                # keep track of start time/frame for later
                mp4_choose_p2.frameNStart = frameN  # exact frame index
                mp4_choose_p2.tStart = t  # local t and not account for scr refresh
                mp4_choose_p2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(mp4_choose_p2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'mp4_choose_p2.started')
                # update status
                mp4_choose_p2.status = STARTED
                mp4_choose_p2.setAutoDraw(True)
                mp4_choose_p2.play()
            
            # if mp4_choose_p2 is stopping this frame...
            if mp4_choose_p2.status == STARTED:
                if bool(False) or mp4_choose_p2.isFinished:
                    # keep track of stop time/frame for later
                    mp4_choose_p2.tStop = t  # not accounting for scr refresh
                    mp4_choose_p2.tStopRefresh = tThisFlipGlobal  # on global time
                    mp4_choose_p2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'mp4_choose_p2.stopped')
                    # update status
                    mp4_choose_p2.status = FINISHED
                    mp4_choose_p2.setAutoDraw(False)
            
            # *choose_prompt_p2* updates
            
            # if choose_prompt_p2 is starting this frame...
            if choose_prompt_p2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                choose_prompt_p2.frameNStart = frameN  # exact frame index
                choose_prompt_p2.tStart = t  # local t and not account for scr refresh
                choose_prompt_p2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(choose_prompt_p2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'choose_prompt_p2.started')
                # update status
                choose_prompt_p2.status = STARTED
                choose_prompt_p2.setAutoDraw(True)
            
            # if choose_prompt_p2 is active this frame...
            if choose_prompt_p2.status == STARTED:
                # update params
                pass
            # *choose_left_p2* updates
            
            # if choose_left_p2 is starting this frame...
            if choose_left_p2.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                choose_left_p2.frameNStart = frameN  # exact frame index
                choose_left_p2.tStart = t  # local t and not account for scr refresh
                choose_left_p2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(choose_left_p2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'choose_left_p2.started')
                # update status
                choose_left_p2.status = STARTED
                win.callOnFlip(choose_left_p2.buttonClock.reset)
                choose_left_p2.setAutoDraw(True)
            
            # if choose_left_p2 is active this frame...
            if choose_left_p2.status == STARTED:
                # update params
                pass
                # check whether choose_left_p2 has been pressed
                if choose_left_p2.isClicked:
                    if not choose_left_p2.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        choose_left_p2.timesOn.append(choose_left_p2.buttonClock.getTime())
                        choose_left_p2.timesOff.append(choose_left_p2.buttonClock.getTime())
                    elif len(choose_left_p2.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        choose_left_p2.timesOff[-1] = choose_left_p2.buttonClock.getTime()
                    if not choose_left_p2.wasClicked:
                        # end routine when choose_left_p2 is clicked
                        continueRoutine = False
                    if not choose_left_p2.wasClicked:
                        # run callback code when choose_left_p2 is clicked
                        participant_response = "left"
            # take note of whether choose_left_p2 was clicked, so that next frame we know if clicks are new
            choose_left_p2.wasClicked = choose_left_p2.isClicked and choose_left_p2.status == STARTED
            # *choose_right_p2* updates
            
            # if choose_right_p2 is starting this frame...
            if choose_right_p2.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                choose_right_p2.frameNStart = frameN  # exact frame index
                choose_right_p2.tStart = t  # local t and not account for scr refresh
                choose_right_p2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(choose_right_p2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'choose_right_p2.started')
                # update status
                choose_right_p2.status = STARTED
                win.callOnFlip(choose_right_p2.buttonClock.reset)
                choose_right_p2.setAutoDraw(True)
            
            # if choose_right_p2 is active this frame...
            if choose_right_p2.status == STARTED:
                # update params
                pass
                # check whether choose_right_p2 has been pressed
                if choose_right_p2.isClicked:
                    if not choose_right_p2.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        choose_right_p2.timesOn.append(choose_right_p2.buttonClock.getTime())
                        choose_right_p2.timesOff.append(choose_right_p2.buttonClock.getTime())
                    elif len(choose_right_p2.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        choose_right_p2.timesOff[-1] = choose_right_p2.buttonClock.getTime()
                    if not choose_right_p2.wasClicked:
                        # end routine when choose_right_p2 is clicked
                        continueRoutine = False
                    if not choose_right_p2.wasClicked:
                        # run callback code when choose_right_p2 is clicked
                        participant_response = "right"
            # take note of whether choose_right_p2 was clicked, so that next frame we know if clicks are new
            choose_right_p2.wasClicked = choose_right_p2.isClicked and choose_right_p2.status == STARTED
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=chooseSentenceRoutine_Attention2,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                chooseSentenceRoutine_Attention2.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if chooseSentenceRoutine_Attention2.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in chooseSentenceRoutine_Attention2.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "chooseSentenceRoutine_Attention2" ---
        for thisComponent in chooseSentenceRoutine_Attention2.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for chooseSentenceRoutine_Attention2
        chooseSentenceRoutine_Attention2.tStop = globalClock.getTime(format='float')
        chooseSentenceRoutine_Attention2.tStopRefresh = tThisFlipGlobal
        thisExp.addData('chooseSentenceRoutine_Attention2.stopped', chooseSentenceRoutine_Attention2.tStop)
        mp4_choose_p2.setAutoDraw(False)
        mp4_choose_p2.stop()  # ensure movie has stopped at end of Routine
        Phase2_exp_pt2.addData('choose_left_p2.numClicks', choose_left_p2.numClicks)
        if choose_left_p2.numClicks:
           Phase2_exp_pt2.addData('choose_left_p2.timesOn', choose_left_p2.timesOn[0])
           Phase2_exp_pt2.addData('choose_left_p2.timesOff', choose_left_p2.timesOff[0])
        else:
           Phase2_exp_pt2.addData('choose_left_p2.timesOn', "")
           Phase2_exp_pt2.addData('choose_left_p2.timesOff', "")
        Phase2_exp_pt2.addData('choose_right_p2.numClicks', choose_right_p2.numClicks)
        if choose_right_p2.numClicks:
           Phase2_exp_pt2.addData('choose_right_p2.timesOn', choose_right_p2.timesOn[0])
           Phase2_exp_pt2.addData('choose_right_p2.timesOff', choose_right_p2.timesOff[0])
        else:
           Phase2_exp_pt2.addData('choose_right_p2.timesOn', "")
           Phase2_exp_pt2.addData('choose_right_p2.timesOff', "")
        # the Routine "chooseSentenceRoutine_Attention2" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "matchRoutine_Evaluation2" ---
        # create an object to store info about Routine matchRoutine_Evaluation2
        matchRoutine_Evaluation2 = data.Routine(
            name='matchRoutine_Evaluation2',
            components=[mp4_match_p2, match_prompt_p2, sentence_match_p2, match_yes_p2, match_no_p2],
        )
        matchRoutine_Evaluation2.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from route_match_p2
        if trial_type != "match":
            continueRoutine = False
        mp4_match_p2.setMovie(filename)
        sentence_match_p2.setText(presented_sentence)
        # reset match_yes_p2 to account for continued clicks & clear times on/off
        match_yes_p2.reset()
        # reset match_no_p2 to account for continued clicks & clear times on/off
        match_no_p2.reset()
        # store start times for matchRoutine_Evaluation2
        matchRoutine_Evaluation2.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        matchRoutine_Evaluation2.tStart = globalClock.getTime(format='float')
        matchRoutine_Evaluation2.status = STARTED
        thisExp.addData('matchRoutine_Evaluation2.started', matchRoutine_Evaluation2.tStart)
        matchRoutine_Evaluation2.maxDuration = None
        # keep track of which components have finished
        matchRoutine_Evaluation2Components = matchRoutine_Evaluation2.components
        for thisComponent in matchRoutine_Evaluation2.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "matchRoutine_Evaluation2" ---
        thisExp.currentRoutine = matchRoutine_Evaluation2
        matchRoutine_Evaluation2.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisPhase2_exp_pt2, 'status') and thisPhase2_exp_pt2.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            # Run 'Each Frame' code from route_match_p2
            if trial_type != "match":
                continueRoutine = False
            
            # *mp4_match_p2* updates
            
            # if mp4_match_p2 is starting this frame...
            if mp4_match_p2.status == NOT_STARTED and trial_type == "match":
                # keep track of start time/frame for later
                mp4_match_p2.frameNStart = frameN  # exact frame index
                mp4_match_p2.tStart = t  # local t and not account for scr refresh
                mp4_match_p2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(mp4_match_p2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'mp4_match_p2.started')
                # update status
                mp4_match_p2.status = STARTED
                mp4_match_p2.setAutoDraw(True)
                mp4_match_p2.play()
            
            # if mp4_match_p2 is stopping this frame...
            if mp4_match_p2.status == STARTED:
                if bool(False) or mp4_match_p2.isFinished:
                    # keep track of stop time/frame for later
                    mp4_match_p2.tStop = t  # not accounting for scr refresh
                    mp4_match_p2.tStopRefresh = tThisFlipGlobal  # on global time
                    mp4_match_p2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'mp4_match_p2.stopped')
                    # update status
                    mp4_match_p2.status = FINISHED
                    mp4_match_p2.setAutoDraw(False)
            
            # *match_prompt_p2* updates
            
            # if match_prompt_p2 is starting this frame...
            if match_prompt_p2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                match_prompt_p2.frameNStart = frameN  # exact frame index
                match_prompt_p2.tStart = t  # local t and not account for scr refresh
                match_prompt_p2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(match_prompt_p2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'match_prompt_p2.started')
                # update status
                match_prompt_p2.status = STARTED
                match_prompt_p2.setAutoDraw(True)
            
            # if match_prompt_p2 is active this frame...
            if match_prompt_p2.status == STARTED:
                # update params
                pass
            
            # *sentence_match_p2* updates
            
            # if sentence_match_p2 is starting this frame...
            if sentence_match_p2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                sentence_match_p2.frameNStart = frameN  # exact frame index
                sentence_match_p2.tStart = t  # local t and not account for scr refresh
                sentence_match_p2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(sentence_match_p2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'sentence_match_p2.started')
                # update status
                sentence_match_p2.status = STARTED
                sentence_match_p2.setAutoDraw(True)
            
            # if sentence_match_p2 is active this frame...
            if sentence_match_p2.status == STARTED:
                # update params
                pass
            # *match_yes_p2* updates
            
            # if match_yes_p2 is starting this frame...
            if match_yes_p2.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                match_yes_p2.frameNStart = frameN  # exact frame index
                match_yes_p2.tStart = t  # local t and not account for scr refresh
                match_yes_p2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(match_yes_p2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'match_yes_p2.started')
                # update status
                match_yes_p2.status = STARTED
                win.callOnFlip(match_yes_p2.buttonClock.reset)
                match_yes_p2.setAutoDraw(True)
            
            # if match_yes_p2 is active this frame...
            if match_yes_p2.status == STARTED:
                # update params
                pass
                # check whether match_yes_p2 has been pressed
                if match_yes_p2.isClicked:
                    if not match_yes_p2.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        match_yes_p2.timesOn.append(match_yes_p2.buttonClock.getTime())
                        match_yes_p2.timesOff.append(match_yes_p2.buttonClock.getTime())
                    elif len(match_yes_p2.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        match_yes_p2.timesOff[-1] = match_yes_p2.buttonClock.getTime()
                    if not match_yes_p2.wasClicked:
                        # end routine when match_yes_p2 is clicked
                        continueRoutine = False
                    if not match_yes_p2.wasClicked:
                        # run callback code when match_yes_p2 is clicked
                        participant_response = "yes"
            # take note of whether match_yes_p2 was clicked, so that next frame we know if clicks are new
            match_yes_p2.wasClicked = match_yes_p2.isClicked and match_yes_p2.status == STARTED
            # *match_no_p2* updates
            
            # if match_no_p2 is starting this frame...
            if match_no_p2.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                match_no_p2.frameNStart = frameN  # exact frame index
                match_no_p2.tStart = t  # local t and not account for scr refresh
                match_no_p2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(match_no_p2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'match_no_p2.started')
                # update status
                match_no_p2.status = STARTED
                win.callOnFlip(match_no_p2.buttonClock.reset)
                match_no_p2.setAutoDraw(True)
            
            # if match_no_p2 is active this frame...
            if match_no_p2.status == STARTED:
                # update params
                pass
                # check whether match_no_p2 has been pressed
                if match_no_p2.isClicked:
                    if not match_no_p2.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        match_no_p2.timesOn.append(match_no_p2.buttonClock.getTime())
                        match_no_p2.timesOff.append(match_no_p2.buttonClock.getTime())
                    elif len(match_no_p2.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        match_no_p2.timesOff[-1] = match_no_p2.buttonClock.getTime()
                    if not match_no_p2.wasClicked:
                        # end routine when match_no_p2 is clicked
                        continueRoutine = False
                    if not match_no_p2.wasClicked:
                        # run callback code when match_no_p2 is clicked
                        participant_response = "no"
            # take note of whether match_no_p2 was clicked, so that next frame we know if clicks are new
            match_no_p2.wasClicked = match_no_p2.isClicked and match_no_p2.status == STARTED
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=matchRoutine_Evaluation2,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                matchRoutine_Evaluation2.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if matchRoutine_Evaluation2.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in matchRoutine_Evaluation2.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "matchRoutine_Evaluation2" ---
        for thisComponent in matchRoutine_Evaluation2.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for matchRoutine_Evaluation2
        matchRoutine_Evaluation2.tStop = globalClock.getTime(format='float')
        matchRoutine_Evaluation2.tStopRefresh = tThisFlipGlobal
        thisExp.addData('matchRoutine_Evaluation2.stopped', matchRoutine_Evaluation2.tStop)
        mp4_match_p2.setAutoDraw(False)
        mp4_match_p2.stop()  # ensure movie has stopped at end of Routine
        Phase2_exp_pt2.addData('match_yes_p2.numClicks', match_yes_p2.numClicks)
        if match_yes_p2.numClicks:
           Phase2_exp_pt2.addData('match_yes_p2.timesOn', match_yes_p2.timesOn[0])
           Phase2_exp_pt2.addData('match_yes_p2.timesOff', match_yes_p2.timesOff[0])
        else:
           Phase2_exp_pt2.addData('match_yes_p2.timesOn', "")
           Phase2_exp_pt2.addData('match_yes_p2.timesOff', "")
        Phase2_exp_pt2.addData('match_no_p2.numClicks', match_no_p2.numClicks)
        if match_no_p2.numClicks:
           Phase2_exp_pt2.addData('match_no_p2.timesOn', match_no_p2.timesOn[0])
           Phase2_exp_pt2.addData('match_no_p2.timesOff', match_no_p2.timesOff[0])
        else:
           Phase2_exp_pt2.addData('match_no_p2.timesOn', "")
           Phase2_exp_pt2.addData('match_no_p2.timesOff', "")
        # the Routine "matchRoutine_Evaluation2" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "feedback_exposure" ---
        # create an object to store info about Routine feedback_exposure
        feedback_exposure = data.Routine(
            name='feedback_exposure',
            components=[feedback_message],
        )
        feedback_exposure.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from make_feedback
        feedback_text = ""
        feedback_colour = "#FFFFFF"
        response_is_correct = False
        
        if trial_type == "exposure":
            continueRoutine = False
        
        else:
            response_is_correct = (
                str(participant_response).strip().lower()
                ==
                str(correct_response).strip().lower()
            )
        
            if response_is_correct:
                feedback_text = "correct!"
                feedback_colour = "#228B22"
            else:
                feedback_text = "incorrect"
                feedback_colour = "#CC5500"
        
            thisExp.addData(
                "participant_response",
                participant_response
            )
        
            thisExp.addData(
                "response_correct",
                int(response_is_correct)
            )
        feedback_message.setColor(feedback_colour, colorSpace='rgb')
        feedback_message.setText(feedback_text)
        # store start times for feedback_exposure
        feedback_exposure.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        feedback_exposure.tStart = globalClock.getTime(format='float')
        feedback_exposure.status = STARTED
        thisExp.addData('feedback_exposure.started', feedback_exposure.tStart)
        feedback_exposure.maxDuration = None
        # keep track of which components have finished
        feedback_exposureComponents = feedback_exposure.components
        for thisComponent in feedback_exposure.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "feedback_exposure" ---
        thisExp.currentRoutine = feedback_exposure
        feedback_exposure.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine and routineTimer.getTime() < 0.75:
            # if trial has changed, end Routine now
            if hasattr(thisPhase2_exp_pt2, 'status') and thisPhase2_exp_pt2.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *feedback_message* updates
            
            # if feedback_message is starting this frame...
            if feedback_message.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                feedback_message.frameNStart = frameN  # exact frame index
                feedback_message.tStart = t  # local t and not account for scr refresh
                feedback_message.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(feedback_message, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'feedback_message.started')
                # update status
                feedback_message.status = STARTED
                feedback_message.setAutoDraw(True)
            
            # if feedback_message is active this frame...
            if feedback_message.status == STARTED:
                # update params
                pass
            
            # if feedback_message is stopping this frame...
            if feedback_message.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > feedback_message.tStartRefresh + 0.75-frameTolerance:
                    # keep track of stop time/frame for later
                    feedback_message.tStop = t  # not accounting for scr refresh
                    feedback_message.tStopRefresh = tThisFlipGlobal  # on global time
                    feedback_message.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'feedback_message.stopped')
                    # update status
                    feedback_message.status = FINISHED
                    feedback_message.setAutoDraw(False)
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=feedback_exposure,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                feedback_exposure.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if feedback_exposure.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in feedback_exposure.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "feedback_exposure" ---
        for thisComponent in feedback_exposure.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for feedback_exposure
        feedback_exposure.tStop = globalClock.getTime(format='float')
        feedback_exposure.tStopRefresh = tThisFlipGlobal
        thisExp.addData('feedback_exposure.stopped', feedback_exposure.tStop)
        # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
        if feedback_exposure.maxDurationReached:
            routineTimer.addTime(-feedback_exposure.maxDuration)
        elif feedback_exposure.forceEnded:
            routineTimer.reset()
        else:
            routineTimer.addTime(-0.750000)
        # mark thisPhase2_exp_pt2 as finished
        if hasattr(thisPhase2_exp_pt2, 'status'):
            thisPhase2_exp_pt2.status = FINISHED
        # if awaiting a pause, pause now
        if Phase2_exp_pt2.status == PAUSED:
            thisExp.status = PAUSED
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[globalClock], 
            )
            # once done pausing, restore running status
            Phase2_exp_pt2.status = STARTED
        thisExp.nextEntry()
        
    # completed 1 repeats of 'Phase2_exp_pt2'
    Phase2_exp_pt2.status = FINISHED
    
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    # --- Prepare to start Routine "test_instructions" ---
    # create an object to store info about Routine test_instructions
    test_instructions = data.Routine(
        name='test_instructions',
        components=[instructions_text_p3, start_test_p3],
    )
    test_instructions.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # reset start_test_p3 to account for continued clicks & clear times on/off
    start_test_p3.reset()
    # store start times for test_instructions
    test_instructions.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    test_instructions.tStart = globalClock.getTime(format='float')
    test_instructions.status = STARTED
    thisExp.addData('test_instructions.started', test_instructions.tStart)
    test_instructions.maxDuration = None
    # keep track of which components have finished
    test_instructionsComponents = test_instructions.components
    for thisComponent in test_instructions.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "test_instructions" ---
    thisExp.currentRoutine = test_instructions
    test_instructions.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *instructions_text_p3* updates
        
        # if instructions_text_p3 is starting this frame...
        if instructions_text_p3.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            instructions_text_p3.frameNStart = frameN  # exact frame index
            instructions_text_p3.tStart = t  # local t and not account for scr refresh
            instructions_text_p3.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(instructions_text_p3, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'instructions_text_p3.started')
            # update status
            instructions_text_p3.status = STARTED
            instructions_text_p3.setAutoDraw(True)
        
        # if instructions_text_p3 is active this frame...
        if instructions_text_p3.status == STARTED:
            # update params
            pass
        # *start_test_p3* updates
        
        # if start_test_p3 is starting this frame...
        if start_test_p3.status == NOT_STARTED and tThisFlip >= 3-frameTolerance:
            # keep track of start time/frame for later
            start_test_p3.frameNStart = frameN  # exact frame index
            start_test_p3.tStart = t  # local t and not account for scr refresh
            start_test_p3.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(start_test_p3, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'start_test_p3.started')
            # update status
            start_test_p3.status = STARTED
            win.callOnFlip(start_test_p3.buttonClock.reset)
            start_test_p3.setAutoDraw(True)
        
        # if start_test_p3 is active this frame...
        if start_test_p3.status == STARTED:
            # update params
            pass
            # check whether start_test_p3 has been pressed
            if start_test_p3.isClicked:
                if not start_test_p3.wasClicked:
                    # if this is a new click, store time of first click and clicked until
                    start_test_p3.timesOn.append(routineTimer.getTime())
                    start_test_p3.timesOff.append(routineTimer.getTime())
                elif len(start_test_p3.timesOff):
                    # if click is continuing from last frame, update time of clicked until
                    start_test_p3.timesOff[-1] = routineTimer.getTime()
                if not start_test_p3.wasClicked:
                    # end routine when start_test_p3 is clicked
                    continueRoutine = False
                if not start_test_p3.wasClicked:
                    # run callback code when start_test_p3 is clicked
                    pass
        # take note of whether start_test_p3 was clicked, so that next frame we know if clicks are new
        start_test_p3.wasClicked = start_test_p3.isClicked and start_test_p3.status == STARTED
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=test_instructions,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            test_instructions.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if test_instructions.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in test_instructions.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "test_instructions" ---
    for thisComponent in test_instructions.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for test_instructions
    test_instructions.tStop = globalClock.getTime(format='float')
    test_instructions.tStopRefresh = tThisFlipGlobal
    thisExp.addData('test_instructions.stopped', test_instructions.tStop)
    thisExp.addData('start_test_p3.numClicks', start_test_p3.numClicks)
    if start_test_p3.numClicks:
       thisExp.addData('start_test_p3.timesOn', start_test_p3.timesOn[0])
       thisExp.addData('start_test_p3.timesOff', start_test_p3.timesOff[0])
    else:
       thisExp.addData('start_test_p3.timesOn', "")
       thisExp.addData('start_test_p3.timesOff', "")
    thisExp.nextEntry()
    # the Routine "test_instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # set up handler to look after randomisation of conditions etc
    Phase3_test = data.TrialHandler2(
        name='Phase3_test',
        nReps=1, 
        method='sequential', 
        extraInfo=expInfo, 
        originPath=-1, 
        trialList=data.importConditions(phase3_conditions), 
        seed=None, 
        isTrials=True, 
    )
    thisExp.addLoop(Phase3_test)  # add the loop to the experiment
    thisPhase3_test = Phase3_test.trialList[0]  # so we can initialise stimuli with some values
    # abbreviate parameter names if possible (e.g. rgb = thisPhase3_test.rgb)
    if thisPhase3_test != None:
        for paramName in thisPhase3_test:
            globals()[paramName] = thisPhase3_test[paramName]
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    for thisPhase3_test in Phase3_test:
        Phase3_test.status = STARTED
        if hasattr(thisPhase3_test, 'status'):
            thisPhase3_test.status = STARTED
        currentLoop = Phase3_test
        thisExp.timestampOnFlip(win, 'thisRow.t', format=globalClock.format)
        if thisSession is not None:
            # if running in a Session with a Liaison client, send data up to now
            thisSession.sendExperimentData()
        # abbreviate parameter names if possible (e.g. rgb = thisPhase3_test.rgb)
        if thisPhase3_test != None:
            for paramName in thisPhase3_test:
                globals()[paramName] = thisPhase3_test[paramName]
        
        # --- Prepare to start Routine "p3_fix_cross" ---
        # create an object to store info about Routine p3_fix_cross
        p3_fix_cross = data.Routine(
            name='p3_fix_cross',
            components=[fixation_p3],
        )
        p3_fix_cross.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # store start times for p3_fix_cross
        p3_fix_cross.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        p3_fix_cross.tStart = globalClock.getTime(format='float')
        p3_fix_cross.status = STARTED
        thisExp.addData('p3_fix_cross.started', p3_fix_cross.tStart)
        p3_fix_cross.maxDuration = None
        # keep track of which components have finished
        p3_fix_crossComponents = p3_fix_cross.components
        for thisComponent in p3_fix_cross.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "p3_fix_cross" ---
        thisExp.currentRoutine = p3_fix_cross
        p3_fix_cross.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine and routineTimer.getTime() < 1.0:
            # if trial has changed, end Routine now
            if hasattr(thisPhase3_test, 'status') and thisPhase3_test.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *fixation_p3* updates
            
            # if fixation_p3 is starting this frame...
            if fixation_p3.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                fixation_p3.frameNStart = frameN  # exact frame index
                fixation_p3.tStart = t  # local t and not account for scr refresh
                fixation_p3.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(fixation_p3, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'fixation_p3.started')
                # update status
                fixation_p3.status = STARTED
                fixation_p3.setAutoDraw(True)
            
            # if fixation_p3 is active this frame...
            if fixation_p3.status == STARTED:
                # update params
                pass
            
            # if fixation_p3 is stopping this frame...
            if fixation_p3.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > fixation_p3.tStartRefresh + 1.0-frameTolerance:
                    # keep track of stop time/frame for later
                    fixation_p3.tStop = t  # not accounting for scr refresh
                    fixation_p3.tStopRefresh = tThisFlipGlobal  # on global time
                    fixation_p3.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'fixation_p3.stopped')
                    # update status
                    fixation_p3.status = FINISHED
                    fixation_p3.setAutoDraw(False)
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=p3_fix_cross,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                p3_fix_cross.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if p3_fix_cross.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in p3_fix_cross.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "p3_fix_cross" ---
        for thisComponent in p3_fix_cross.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for p3_fix_cross
        p3_fix_cross.tStop = globalClock.getTime(format='float')
        p3_fix_cross.tStopRefresh = tThisFlipGlobal
        thisExp.addData('p3_fix_cross.stopped', p3_fix_cross.tStop)
        # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
        if p3_fix_cross.maxDurationReached:
            routineTimer.addTime(-p3_fix_cross.maxDuration)
        elif p3_fix_cross.forceEnded:
            routineTimer.reset()
        else:
            routineTimer.addTime(-1.000000)
        
        # --- Prepare to start Routine "matchRoutine_EvaluationTest" ---
        # create an object to store info about Routine matchRoutine_EvaluationTest
        matchRoutine_EvaluationTest = data.Routine(
            name='matchRoutine_EvaluationTest',
            components=[mp4_match_p3, match_prompt_p3, sentence_match_p3, match_no_p3, match_yes_p3],
        )
        matchRoutine_EvaluationTest.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from route_match_p3
        if trial_type != "match":
            continueRoutine = False
        mp4_match_p3.setMovie(filename)
        sentence_match_p3.setText(target_sentence)
        # reset match_no_p3 to account for continued clicks & clear times on/off
        match_no_p3.reset()
        # reset match_yes_p3 to account for continued clicks & clear times on/off
        match_yes_p3.reset()
        # store start times for matchRoutine_EvaluationTest
        matchRoutine_EvaluationTest.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        matchRoutine_EvaluationTest.tStart = globalClock.getTime(format='float')
        matchRoutine_EvaluationTest.status = STARTED
        thisExp.addData('matchRoutine_EvaluationTest.started', matchRoutine_EvaluationTest.tStart)
        matchRoutine_EvaluationTest.maxDuration = None
        # keep track of which components have finished
        matchRoutine_EvaluationTestComponents = matchRoutine_EvaluationTest.components
        for thisComponent in matchRoutine_EvaluationTest.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "matchRoutine_EvaluationTest" ---
        thisExp.currentRoutine = matchRoutine_EvaluationTest
        matchRoutine_EvaluationTest.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisPhase3_test, 'status') and thisPhase3_test.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            # Run 'Each Frame' code from route_match_p3
            if trial_type != "match":
                continueRoutine = False
            
            # *mp4_match_p3* updates
            
            # if mp4_match_p3 is starting this frame...
            if mp4_match_p3.status == NOT_STARTED and trial_type == "match":
                # keep track of start time/frame for later
                mp4_match_p3.frameNStart = frameN  # exact frame index
                mp4_match_p3.tStart = t  # local t and not account for scr refresh
                mp4_match_p3.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(mp4_match_p3, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'mp4_match_p3.started')
                # update status
                mp4_match_p3.status = STARTED
                mp4_match_p3.setAutoDraw(True)
                mp4_match_p3.play()
            
            # if mp4_match_p3 is stopping this frame...
            if mp4_match_p3.status == STARTED:
                if bool(False) or mp4_match_p3.isFinished:
                    # keep track of stop time/frame for later
                    mp4_match_p3.tStop = t  # not accounting for scr refresh
                    mp4_match_p3.tStopRefresh = tThisFlipGlobal  # on global time
                    mp4_match_p3.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'mp4_match_p3.stopped')
                    # update status
                    mp4_match_p3.status = FINISHED
                    mp4_match_p3.setAutoDraw(False)
            
            # *match_prompt_p3* updates
            
            # if match_prompt_p3 is starting this frame...
            if match_prompt_p3.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                match_prompt_p3.frameNStart = frameN  # exact frame index
                match_prompt_p3.tStart = t  # local t and not account for scr refresh
                match_prompt_p3.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(match_prompt_p3, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'match_prompt_p3.started')
                # update status
                match_prompt_p3.status = STARTED
                match_prompt_p3.setAutoDraw(True)
            
            # if match_prompt_p3 is active this frame...
            if match_prompt_p3.status == STARTED:
                # update params
                pass
            
            # *sentence_match_p3* updates
            
            # if sentence_match_p3 is starting this frame...
            if sentence_match_p3.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                sentence_match_p3.frameNStart = frameN  # exact frame index
                sentence_match_p3.tStart = t  # local t and not account for scr refresh
                sentence_match_p3.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(sentence_match_p3, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'sentence_match_p3.started')
                # update status
                sentence_match_p3.status = STARTED
                sentence_match_p3.setAutoDraw(True)
            
            # if sentence_match_p3 is active this frame...
            if sentence_match_p3.status == STARTED:
                # update params
                pass
            # *match_no_p3* updates
            
            # if match_no_p3 is starting this frame...
            if match_no_p3.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                match_no_p3.frameNStart = frameN  # exact frame index
                match_no_p3.tStart = t  # local t and not account for scr refresh
                match_no_p3.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(match_no_p3, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'match_no_p3.started')
                # update status
                match_no_p3.status = STARTED
                win.callOnFlip(match_no_p3.buttonClock.reset)
                match_no_p3.setAutoDraw(True)
            
            # if match_no_p3 is active this frame...
            if match_no_p3.status == STARTED:
                # update params
                pass
                # check whether match_no_p3 has been pressed
                if match_no_p3.isClicked:
                    if not match_no_p3.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        match_no_p3.timesOn.append(match_no_p3.buttonClock.getTime())
                        match_no_p3.timesOff.append(match_no_p3.buttonClock.getTime())
                    elif len(match_no_p3.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        match_no_p3.timesOff[-1] = match_no_p3.buttonClock.getTime()
                    if not match_no_p3.wasClicked:
                        # end routine when match_no_p3 is clicked
                        continueRoutine = False
                    if not match_no_p3.wasClicked:
                        # run callback code when match_no_p3 is clicked
                        pass
            # take note of whether match_no_p3 was clicked, so that next frame we know if clicks are new
            match_no_p3.wasClicked = match_no_p3.isClicked and match_no_p3.status == STARTED
            # *match_yes_p3* updates
            
            # if match_yes_p3 is starting this frame...
            if match_yes_p3.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
                # keep track of start time/frame for later
                match_yes_p3.frameNStart = frameN  # exact frame index
                match_yes_p3.tStart = t  # local t and not account for scr refresh
                match_yes_p3.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(match_yes_p3, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'match_yes_p3.started')
                # update status
                match_yes_p3.status = STARTED
                win.callOnFlip(match_yes_p3.buttonClock.reset)
                match_yes_p3.setAutoDraw(True)
            
            # if match_yes_p3 is active this frame...
            if match_yes_p3.status == STARTED:
                # update params
                pass
                # check whether match_yes_p3 has been pressed
                if match_yes_p3.isClicked:
                    if not match_yes_p3.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        match_yes_p3.timesOn.append(match_yes_p3.buttonClock.getTime())
                        match_yes_p3.timesOff.append(match_yes_p3.buttonClock.getTime())
                    elif len(match_yes_p3.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        match_yes_p3.timesOff[-1] = match_yes_p3.buttonClock.getTime()
                    if not match_yes_p3.wasClicked:
                        # end routine when match_yes_p3 is clicked
                        continueRoutine = False
                    if not match_yes_p3.wasClicked:
                        # run callback code when match_yes_p3 is clicked
                        pass
            # take note of whether match_yes_p3 was clicked, so that next frame we know if clicks are new
            match_yes_p3.wasClicked = match_yes_p3.isClicked and match_yes_p3.status == STARTED
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=matchRoutine_EvaluationTest,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                matchRoutine_EvaluationTest.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if matchRoutine_EvaluationTest.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in matchRoutine_EvaluationTest.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "matchRoutine_EvaluationTest" ---
        for thisComponent in matchRoutine_EvaluationTest.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for matchRoutine_EvaluationTest
        matchRoutine_EvaluationTest.tStop = globalClock.getTime(format='float')
        matchRoutine_EvaluationTest.tStopRefresh = tThisFlipGlobal
        thisExp.addData('matchRoutine_EvaluationTest.stopped', matchRoutine_EvaluationTest.tStop)
        mp4_match_p3.setAutoDraw(False)
        mp4_match_p3.stop()  # ensure movie has stopped at end of Routine
        Phase3_test.addData('match_no_p3.numClicks', match_no_p3.numClicks)
        if match_no_p3.numClicks:
           Phase3_test.addData('match_no_p3.timesOn', match_no_p3.timesOn[0])
           Phase3_test.addData('match_no_p3.timesOff', match_no_p3.timesOff[0])
        else:
           Phase3_test.addData('match_no_p3.timesOn', "")
           Phase3_test.addData('match_no_p3.timesOff', "")
        Phase3_test.addData('match_yes_p3.numClicks', match_yes_p3.numClicks)
        if match_yes_p3.numClicks:
           Phase3_test.addData('match_yes_p3.timesOn', match_yes_p3.timesOn[0])
           Phase3_test.addData('match_yes_p3.timesOff', match_yes_p3.timesOff[0])
        else:
           Phase3_test.addData('match_yes_p3.timesOn', "")
           Phase3_test.addData('match_yes_p3.timesOff', "")
        # the Routine "matchRoutine_EvaluationTest" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "sentenceBuildRoutine_Test" ---
        # create an object to store info about Routine sentenceBuildRoutine_Test
        sentenceBuildRoutine_Test = data.Routine(
            name='sentenceBuildRoutine_Test',
            components=[mp4_build_test, build_prompt_test_text, built_sentence_test, word_spickle_test, word_smoodle_test, word_impo_test, word_ulpa_test, word_brank_test, word_nibrank_test, word_swoot_test, word_strat_test, word_roroto_test, word_nonoro_test, word_purpun_test, word_oran_test, word_muvu_test, undo_build_test, clear_build_test, submit_build_test, build_warningmessage_text],
        )
        sentenceBuildRoutine_Test.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from route_build_test
        if trial_type != "build":
            continueRoutine = False
        mp4_build_test.setMovie(filename)
        # reset word_spickle_test to account for continued clicks & clear times on/off
        word_spickle_test.reset()
        # reset word_smoodle_test to account for continued clicks & clear times on/off
        word_smoodle_test.reset()
        # reset word_impo_test to account for continued clicks & clear times on/off
        word_impo_test.reset()
        # reset word_ulpa_test to account for continued clicks & clear times on/off
        word_ulpa_test.reset()
        # reset word_brank_test to account for continued clicks & clear times on/off
        word_brank_test.reset()
        # reset word_nibrank_test to account for continued clicks & clear times on/off
        word_nibrank_test.reset()
        # reset word_swoot_test to account for continued clicks & clear times on/off
        word_swoot_test.reset()
        # reset word_strat_test to account for continued clicks & clear times on/off
        word_strat_test.reset()
        # reset word_roroto_test to account for continued clicks & clear times on/off
        word_roroto_test.reset()
        # reset word_nonoro_test to account for continued clicks & clear times on/off
        word_nonoro_test.reset()
        # reset word_purpun_test to account for continued clicks & clear times on/off
        word_purpun_test.reset()
        # reset word_oran_test to account for continued clicks & clear times on/off
        word_oran_test.reset()
        # reset word_muvu_test to account for continued clicks & clear times on/off
        word_muvu_test.reset()
        # reset undo_build_test to account for continued clicks & clear times on/off
        undo_build_test.reset()
        # reset clear_build_test to account for continued clicks & clear times on/off
        clear_build_test.reset()
        # reset submit_build_test to account for continued clicks & clear times on/off
        submit_build_test.reset()
        # Run 'Begin Routine' code from build_logic_test
        selected_words = []
        built_sentence = ""
        build_message = ""
        
        word_buttons = [
            (word_spickle_test, "spickle"),
            (word_smoodle_test, "smoodle"),
            (word_impo_test, "impo"),
            (word_ulpa_test, "ulpa"),
            (word_brank_test, "brank"),
            (word_nibrank_test, "nibrank"),
            (word_swoot_test, "swoot"),
            (word_strat_test, "strat"),
            (word_roroto_test, "roroto"),
            (word_nonoro_test, "nonoro"),
            (word_purpun_test, "purpun"),
            (word_oran_test, "oran"),
            (word_gren_test, "gren"),
            (word_bloon_test, "bloon"),
            (word_muvu_test, "muvu"),
        ]
        
        last_word_clicks = [
            button.numClicks for button, _ in word_buttons
        ]
        
        last_undo_clicks = undo_build_test.numClicks
        last_clear_clicks = clear_build_test.numClicks
        last_submit_clicks = submit_build_test.numClicks
        # store start times for sentenceBuildRoutine_Test
        sentenceBuildRoutine_Test.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        sentenceBuildRoutine_Test.tStart = globalClock.getTime(format='float')
        sentenceBuildRoutine_Test.status = STARTED
        thisExp.addData('sentenceBuildRoutine_Test.started', sentenceBuildRoutine_Test.tStart)
        sentenceBuildRoutine_Test.maxDuration = None
        # keep track of which components have finished
        sentenceBuildRoutine_TestComponents = sentenceBuildRoutine_Test.components
        for thisComponent in sentenceBuildRoutine_Test.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "sentenceBuildRoutine_Test" ---
        thisExp.currentRoutine = sentenceBuildRoutine_Test
        sentenceBuildRoutine_Test.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisPhase3_test, 'status') and thisPhase3_test.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            # Run 'Each Frame' code from route_build_test
            if trial_type != "build":
                continueRoutine = False
            
            # *mp4_build_test* updates
            
            # if mp4_build_test is starting this frame...
            if mp4_build_test.status == NOT_STARTED and trial_type == "build":
                # keep track of start time/frame for later
                mp4_build_test.frameNStart = frameN  # exact frame index
                mp4_build_test.tStart = t  # local t and not account for scr refresh
                mp4_build_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(mp4_build_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'mp4_build_test.started')
                # update status
                mp4_build_test.status = STARTED
                mp4_build_test.setAutoDraw(True)
                mp4_build_test.play()
            
            # if mp4_build_test is stopping this frame...
            if mp4_build_test.status == STARTED:
                if bool(False) or mp4_build_test.isFinished:
                    # keep track of stop time/frame for later
                    mp4_build_test.tStop = t  # not accounting for scr refresh
                    mp4_build_test.tStopRefresh = tThisFlipGlobal  # on global time
                    mp4_build_test.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'mp4_build_test.stopped')
                    # update status
                    mp4_build_test.status = FINISHED
                    mp4_build_test.setAutoDraw(False)
            
            # *build_prompt_test_text* updates
            
            # if build_prompt_test_text is starting this frame...
            if build_prompt_test_text.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                build_prompt_test_text.frameNStart = frameN  # exact frame index
                build_prompt_test_text.tStart = t  # local t and not account for scr refresh
                build_prompt_test_text.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(build_prompt_test_text, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'build_prompt_test_text.started')
                # update status
                build_prompt_test_text.status = STARTED
                build_prompt_test_text.setAutoDraw(True)
            
            # if build_prompt_test_text is active this frame...
            if build_prompt_test_text.status == STARTED:
                # update params
                pass
            
            # *built_sentence_test* updates
            
            # if built_sentence_test is starting this frame...
            if built_sentence_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                built_sentence_test.frameNStart = frameN  # exact frame index
                built_sentence_test.tStart = t  # local t and not account for scr refresh
                built_sentence_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(built_sentence_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'built_sentence_test.started')
                # update status
                built_sentence_test.status = STARTED
                built_sentence_test.setAutoDraw(True)
            
            # if built_sentence_test is active this frame...
            if built_sentence_test.status == STARTED:
                # update params
                built_sentence_test.setText(built_sentence, log=False)
            # *word_spickle_test* updates
            
            # if word_spickle_test is starting this frame...
            if word_spickle_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_spickle_test.frameNStart = frameN  # exact frame index
                word_spickle_test.tStart = t  # local t and not account for scr refresh
                word_spickle_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_spickle_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_spickle_test.started')
                # update status
                word_spickle_test.status = STARTED
                win.callOnFlip(word_spickle_test.buttonClock.reset)
                word_spickle_test.setAutoDraw(True)
            
            # if word_spickle_test is active this frame...
            if word_spickle_test.status == STARTED:
                # update params
                pass
                # check whether word_spickle_test has been pressed
                if word_spickle_test.isClicked:
                    if not word_spickle_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_spickle_test.timesOn.append(routineTimer.getTime())
                        word_spickle_test.timesOff.append(routineTimer.getTime())
                    elif len(word_spickle_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_spickle_test.timesOff[-1] = routineTimer.getTime()
                    if not word_spickle_test.wasClicked:
                        # run callback code when word_spickle_test is clicked
                        pass
            # take note of whether word_spickle_test was clicked, so that next frame we know if clicks are new
            word_spickle_test.wasClicked = word_spickle_test.isClicked and word_spickle_test.status == STARTED
            # *word_smoodle_test* updates
            
            # if word_smoodle_test is starting this frame...
            if word_smoodle_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_smoodle_test.frameNStart = frameN  # exact frame index
                word_smoodle_test.tStart = t  # local t and not account for scr refresh
                word_smoodle_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_smoodle_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_smoodle_test.started')
                # update status
                word_smoodle_test.status = STARTED
                win.callOnFlip(word_smoodle_test.buttonClock.reset)
                word_smoodle_test.setAutoDraw(True)
            
            # if word_smoodle_test is active this frame...
            if word_smoodle_test.status == STARTED:
                # update params
                pass
                # check whether word_smoodle_test has been pressed
                if word_smoodle_test.isClicked:
                    if not word_smoodle_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_smoodle_test.timesOn.append(routineTimer.getTime())
                        word_smoodle_test.timesOff.append(routineTimer.getTime())
                    elif len(word_smoodle_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_smoodle_test.timesOff[-1] = routineTimer.getTime()
                    if not word_smoodle_test.wasClicked:
                        # run callback code when word_smoodle_test is clicked
                        pass
            # take note of whether word_smoodle_test was clicked, so that next frame we know if clicks are new
            word_smoodle_test.wasClicked = word_smoodle_test.isClicked and word_smoodle_test.status == STARTED
            # *word_impo_test* updates
            
            # if word_impo_test is starting this frame...
            if word_impo_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_impo_test.frameNStart = frameN  # exact frame index
                word_impo_test.tStart = t  # local t and not account for scr refresh
                word_impo_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_impo_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_impo_test.started')
                # update status
                word_impo_test.status = STARTED
                win.callOnFlip(word_impo_test.buttonClock.reset)
                word_impo_test.setAutoDraw(True)
            
            # if word_impo_test is active this frame...
            if word_impo_test.status == STARTED:
                # update params
                pass
                # check whether word_impo_test has been pressed
                if word_impo_test.isClicked:
                    if not word_impo_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_impo_test.timesOn.append(routineTimer.getTime())
                        word_impo_test.timesOff.append(routineTimer.getTime())
                    elif len(word_impo_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_impo_test.timesOff[-1] = routineTimer.getTime()
                    if not word_impo_test.wasClicked:
                        # run callback code when word_impo_test is clicked
                        pass
            # take note of whether word_impo_test was clicked, so that next frame we know if clicks are new
            word_impo_test.wasClicked = word_impo_test.isClicked and word_impo_test.status == STARTED
            # *word_ulpa_test* updates
            
            # if word_ulpa_test is starting this frame...
            if word_ulpa_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_ulpa_test.frameNStart = frameN  # exact frame index
                word_ulpa_test.tStart = t  # local t and not account for scr refresh
                word_ulpa_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_ulpa_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_ulpa_test.started')
                # update status
                word_ulpa_test.status = STARTED
                win.callOnFlip(word_ulpa_test.buttonClock.reset)
                word_ulpa_test.setAutoDraw(True)
            
            # if word_ulpa_test is active this frame...
            if word_ulpa_test.status == STARTED:
                # update params
                pass
                # check whether word_ulpa_test has been pressed
                if word_ulpa_test.isClicked:
                    if not word_ulpa_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_ulpa_test.timesOn.append(routineTimer.getTime())
                        word_ulpa_test.timesOff.append(routineTimer.getTime())
                    elif len(word_ulpa_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_ulpa_test.timesOff[-1] = routineTimer.getTime()
                    if not word_ulpa_test.wasClicked:
                        # run callback code when word_ulpa_test is clicked
                        pass
            # take note of whether word_ulpa_test was clicked, so that next frame we know if clicks are new
            word_ulpa_test.wasClicked = word_ulpa_test.isClicked and word_ulpa_test.status == STARTED
            # *word_brank_test* updates
            
            # if word_brank_test is starting this frame...
            if word_brank_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_brank_test.frameNStart = frameN  # exact frame index
                word_brank_test.tStart = t  # local t and not account for scr refresh
                word_brank_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_brank_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_brank_test.started')
                # update status
                word_brank_test.status = STARTED
                win.callOnFlip(word_brank_test.buttonClock.reset)
                word_brank_test.setAutoDraw(True)
            
            # if word_brank_test is active this frame...
            if word_brank_test.status == STARTED:
                # update params
                pass
                # check whether word_brank_test has been pressed
                if word_brank_test.isClicked:
                    if not word_brank_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_brank_test.timesOn.append(routineTimer.getTime())
                        word_brank_test.timesOff.append(routineTimer.getTime())
                    elif len(word_brank_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_brank_test.timesOff[-1] = routineTimer.getTime()
                    if not word_brank_test.wasClicked:
                        # run callback code when word_brank_test is clicked
                        pass
            # take note of whether word_brank_test was clicked, so that next frame we know if clicks are new
            word_brank_test.wasClicked = word_brank_test.isClicked and word_brank_test.status == STARTED
            # *word_nibrank_test* updates
            
            # if word_nibrank_test is starting this frame...
            if word_nibrank_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_nibrank_test.frameNStart = frameN  # exact frame index
                word_nibrank_test.tStart = t  # local t and not account for scr refresh
                word_nibrank_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_nibrank_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_nibrank_test.started')
                # update status
                word_nibrank_test.status = STARTED
                win.callOnFlip(word_nibrank_test.buttonClock.reset)
                word_nibrank_test.setAutoDraw(True)
            
            # if word_nibrank_test is active this frame...
            if word_nibrank_test.status == STARTED:
                # update params
                pass
                # check whether word_nibrank_test has been pressed
                if word_nibrank_test.isClicked:
                    if not word_nibrank_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_nibrank_test.timesOn.append(routineTimer.getTime())
                        word_nibrank_test.timesOff.append(routineTimer.getTime())
                    elif len(word_nibrank_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_nibrank_test.timesOff[-1] = routineTimer.getTime()
                    if not word_nibrank_test.wasClicked:
                        # run callback code when word_nibrank_test is clicked
                        pass
            # take note of whether word_nibrank_test was clicked, so that next frame we know if clicks are new
            word_nibrank_test.wasClicked = word_nibrank_test.isClicked and word_nibrank_test.status == STARTED
            # *word_swoot_test* updates
            
            # if word_swoot_test is starting this frame...
            if word_swoot_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_swoot_test.frameNStart = frameN  # exact frame index
                word_swoot_test.tStart = t  # local t and not account for scr refresh
                word_swoot_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_swoot_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_swoot_test.started')
                # update status
                word_swoot_test.status = STARTED
                win.callOnFlip(word_swoot_test.buttonClock.reset)
                word_swoot_test.setAutoDraw(True)
            
            # if word_swoot_test is active this frame...
            if word_swoot_test.status == STARTED:
                # update params
                pass
                # check whether word_swoot_test has been pressed
                if word_swoot_test.isClicked:
                    if not word_swoot_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_swoot_test.timesOn.append(routineTimer.getTime())
                        word_swoot_test.timesOff.append(routineTimer.getTime())
                    elif len(word_swoot_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_swoot_test.timesOff[-1] = routineTimer.getTime()
                    if not word_swoot_test.wasClicked:
                        # run callback code when word_swoot_test is clicked
                        pass
            # take note of whether word_swoot_test was clicked, so that next frame we know if clicks are new
            word_swoot_test.wasClicked = word_swoot_test.isClicked and word_swoot_test.status == STARTED
            # *word_strat_test* updates
            
            # if word_strat_test is starting this frame...
            if word_strat_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_strat_test.frameNStart = frameN  # exact frame index
                word_strat_test.tStart = t  # local t and not account for scr refresh
                word_strat_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_strat_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_strat_test.started')
                # update status
                word_strat_test.status = STARTED
                win.callOnFlip(word_strat_test.buttonClock.reset)
                word_strat_test.setAutoDraw(True)
            
            # if word_strat_test is active this frame...
            if word_strat_test.status == STARTED:
                # update params
                pass
                # check whether word_strat_test has been pressed
                if word_strat_test.isClicked:
                    if not word_strat_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_strat_test.timesOn.append(routineTimer.getTime())
                        word_strat_test.timesOff.append(routineTimer.getTime())
                    elif len(word_strat_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_strat_test.timesOff[-1] = routineTimer.getTime()
                    if not word_strat_test.wasClicked:
                        # run callback code when word_strat_test is clicked
                        pass
            # take note of whether word_strat_test was clicked, so that next frame we know if clicks are new
            word_strat_test.wasClicked = word_strat_test.isClicked and word_strat_test.status == STARTED
            # *word_roroto_test* updates
            
            # if word_roroto_test is starting this frame...
            if word_roroto_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_roroto_test.frameNStart = frameN  # exact frame index
                word_roroto_test.tStart = t  # local t and not account for scr refresh
                word_roroto_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_roroto_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_roroto_test.started')
                # update status
                word_roroto_test.status = STARTED
                win.callOnFlip(word_roroto_test.buttonClock.reset)
                word_roroto_test.setAutoDraw(True)
            
            # if word_roroto_test is active this frame...
            if word_roroto_test.status == STARTED:
                # update params
                pass
                # check whether word_roroto_test has been pressed
                if word_roroto_test.isClicked:
                    if not word_roroto_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_roroto_test.timesOn.append(routineTimer.getTime())
                        word_roroto_test.timesOff.append(routineTimer.getTime())
                    elif len(word_roroto_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_roroto_test.timesOff[-1] = routineTimer.getTime()
                    if not word_roroto_test.wasClicked:
                        # run callback code when word_roroto_test is clicked
                        pass
            # take note of whether word_roroto_test was clicked, so that next frame we know if clicks are new
            word_roroto_test.wasClicked = word_roroto_test.isClicked and word_roroto_test.status == STARTED
            # *word_nonoro_test* updates
            
            # if word_nonoro_test is starting this frame...
            if word_nonoro_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_nonoro_test.frameNStart = frameN  # exact frame index
                word_nonoro_test.tStart = t  # local t and not account for scr refresh
                word_nonoro_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_nonoro_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_nonoro_test.started')
                # update status
                word_nonoro_test.status = STARTED
                win.callOnFlip(word_nonoro_test.buttonClock.reset)
                word_nonoro_test.setAutoDraw(True)
            
            # if word_nonoro_test is active this frame...
            if word_nonoro_test.status == STARTED:
                # update params
                pass
                # check whether word_nonoro_test has been pressed
                if word_nonoro_test.isClicked:
                    if not word_nonoro_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_nonoro_test.timesOn.append(routineTimer.getTime())
                        word_nonoro_test.timesOff.append(routineTimer.getTime())
                    elif len(word_nonoro_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_nonoro_test.timesOff[-1] = routineTimer.getTime()
                    if not word_nonoro_test.wasClicked:
                        # run callback code when word_nonoro_test is clicked
                        pass
            # take note of whether word_nonoro_test was clicked, so that next frame we know if clicks are new
            word_nonoro_test.wasClicked = word_nonoro_test.isClicked and word_nonoro_test.status == STARTED
            # *word_purpun_test* updates
            
            # if word_purpun_test is starting this frame...
            if word_purpun_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_purpun_test.frameNStart = frameN  # exact frame index
                word_purpun_test.tStart = t  # local t and not account for scr refresh
                word_purpun_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_purpun_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_purpun_test.started')
                # update status
                word_purpun_test.status = STARTED
                win.callOnFlip(word_purpun_test.buttonClock.reset)
                word_purpun_test.setAutoDraw(True)
            
            # if word_purpun_test is active this frame...
            if word_purpun_test.status == STARTED:
                # update params
                pass
                # check whether word_purpun_test has been pressed
                if word_purpun_test.isClicked:
                    if not word_purpun_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_purpun_test.timesOn.append(routineTimer.getTime())
                        word_purpun_test.timesOff.append(routineTimer.getTime())
                    elif len(word_purpun_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_purpun_test.timesOff[-1] = routineTimer.getTime()
                    if not word_purpun_test.wasClicked:
                        # run callback code when word_purpun_test is clicked
                        pass
            # take note of whether word_purpun_test was clicked, so that next frame we know if clicks are new
            word_purpun_test.wasClicked = word_purpun_test.isClicked and word_purpun_test.status == STARTED
            # *word_oran_test* updates
            
            # if word_oran_test is starting this frame...
            if word_oran_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_oran_test.frameNStart = frameN  # exact frame index
                word_oran_test.tStart = t  # local t and not account for scr refresh
                word_oran_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_oran_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_oran_test.started')
                # update status
                word_oran_test.status = STARTED
                win.callOnFlip(word_oran_test.buttonClock.reset)
                word_oran_test.setAutoDraw(True)
            
            # if word_oran_test is active this frame...
            if word_oran_test.status == STARTED:
                # update params
                pass
                # check whether word_oran_test has been pressed
                if word_oran_test.isClicked:
                    if not word_oran_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_oran_test.timesOn.append(routineTimer.getTime())
                        word_oran_test.timesOff.append(routineTimer.getTime())
                    elif len(word_oran_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_oran_test.timesOff[-1] = routineTimer.getTime()
                    if not word_oran_test.wasClicked:
                        # run callback code when word_oran_test is clicked
                        pass
            # take note of whether word_oran_test was clicked, so that next frame we know if clicks are new
            word_oran_test.wasClicked = word_oran_test.isClicked and word_oran_test.status == STARTED
            # *word_muvu_test* updates
            
            # if word_muvu_test is starting this frame...
            if word_muvu_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                word_muvu_test.frameNStart = frameN  # exact frame index
                word_muvu_test.tStart = t  # local t and not account for scr refresh
                word_muvu_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(word_muvu_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'word_muvu_test.started')
                # update status
                word_muvu_test.status = STARTED
                win.callOnFlip(word_muvu_test.buttonClock.reset)
                word_muvu_test.setAutoDraw(True)
            
            # if word_muvu_test is active this frame...
            if word_muvu_test.status == STARTED:
                # update params
                pass
                # check whether word_muvu_test has been pressed
                if word_muvu_test.isClicked:
                    if not word_muvu_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        word_muvu_test.timesOn.append(routineTimer.getTime())
                        word_muvu_test.timesOff.append(routineTimer.getTime())
                    elif len(word_muvu_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        word_muvu_test.timesOff[-1] = routineTimer.getTime()
                    if not word_muvu_test.wasClicked:
                        # run callback code when word_muvu_test is clicked
                        pass
            # take note of whether word_muvu_test was clicked, so that next frame we know if clicks are new
            word_muvu_test.wasClicked = word_muvu_test.isClicked and word_muvu_test.status == STARTED
            # *undo_build_test* updates
            
            # if undo_build_test is starting this frame...
            if undo_build_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                undo_build_test.frameNStart = frameN  # exact frame index
                undo_build_test.tStart = t  # local t and not account for scr refresh
                undo_build_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(undo_build_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'undo_build_test.started')
                # update status
                undo_build_test.status = STARTED
                win.callOnFlip(undo_build_test.buttonClock.reset)
                undo_build_test.setAutoDraw(True)
            
            # if undo_build_test is active this frame...
            if undo_build_test.status == STARTED:
                # update params
                pass
                # check whether undo_build_test has been pressed
                if undo_build_test.isClicked:
                    if not undo_build_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        undo_build_test.timesOn.append(routineTimer.getTime())
                        undo_build_test.timesOff.append(routineTimer.getTime())
                    elif len(undo_build_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        undo_build_test.timesOff[-1] = routineTimer.getTime()
                    if not undo_build_test.wasClicked:
                        # run callback code when undo_build_test is clicked
                        pass
            # take note of whether undo_build_test was clicked, so that next frame we know if clicks are new
            undo_build_test.wasClicked = undo_build_test.isClicked and undo_build_test.status == STARTED
            # *clear_build_test* updates
            
            # if clear_build_test is starting this frame...
            if clear_build_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                clear_build_test.frameNStart = frameN  # exact frame index
                clear_build_test.tStart = t  # local t and not account for scr refresh
                clear_build_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(clear_build_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'clear_build_test.started')
                # update status
                clear_build_test.status = STARTED
                win.callOnFlip(clear_build_test.buttonClock.reset)
                clear_build_test.setAutoDraw(True)
            
            # if clear_build_test is active this frame...
            if clear_build_test.status == STARTED:
                # update params
                pass
                # check whether clear_build_test has been pressed
                if clear_build_test.isClicked:
                    if not clear_build_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        clear_build_test.timesOn.append(routineTimer.getTime())
                        clear_build_test.timesOff.append(routineTimer.getTime())
                    elif len(clear_build_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        clear_build_test.timesOff[-1] = routineTimer.getTime()
                    if not clear_build_test.wasClicked:
                        # run callback code when clear_build_test is clicked
                        pass
            # take note of whether clear_build_test was clicked, so that next frame we know if clicks are new
            clear_build_test.wasClicked = clear_build_test.isClicked and clear_build_test.status == STARTED
            # *submit_build_test* updates
            
            # if submit_build_test is starting this frame...
            if submit_build_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                submit_build_test.frameNStart = frameN  # exact frame index
                submit_build_test.tStart = t  # local t and not account for scr refresh
                submit_build_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(submit_build_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'submit_build_test.started')
                # update status
                submit_build_test.status = STARTED
                win.callOnFlip(submit_build_test.buttonClock.reset)
                submit_build_test.setAutoDraw(True)
            
            # if submit_build_test is active this frame...
            if submit_build_test.status == STARTED:
                # update params
                pass
                # check whether submit_build_test has been pressed
                if submit_build_test.isClicked:
                    if not submit_build_test.wasClicked:
                        # if this is a new click, store time of first click and clicked until
                        submit_build_test.timesOn.append(routineTimer.getTime())
                        submit_build_test.timesOff.append(routineTimer.getTime())
                    elif len(submit_build_test.timesOff):
                        # if click is continuing from last frame, update time of clicked until
                        submit_build_test.timesOff[-1] = routineTimer.getTime()
                    if not submit_build_test.wasClicked:
                        # run callback code when submit_build_test is clicked
                        pass
            # take note of whether submit_build_test was clicked, so that next frame we know if clicks are new
            submit_build_test.wasClicked = submit_build_test.isClicked and submit_build_test.status == STARTED
            
            # *build_warningmessage_text* updates
            
            # if build_warningmessage_text is starting this frame...
            if build_warningmessage_text.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                build_warningmessage_text.frameNStart = frameN  # exact frame index
                build_warningmessage_text.tStart = t  # local t and not account for scr refresh
                build_warningmessage_text.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(build_warningmessage_text, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'build_warningmessage_text.started')
                # update status
                build_warningmessage_text.status = STARTED
                build_warningmessage_text.setAutoDraw(True)
            
            # if build_warningmessage_text is active this frame...
            if build_warningmessage_text.status == STARTED:
                # update params
                build_warningmessage_text.setText(build_message, log=False)
            # Run 'Each Frame' code from build_logic_test
            # Add every newly clicked word.
            for i, (button, word) in enumerate(word_buttons):
                while button.numClicks > last_word_clicks[i]:
                    selected_words.append(word)
                    last_word_clicks[i] += 1
            
            # Remove the most recently selected word.
            while undo_build_test.numClicks > last_undo_clicks:
                if len(selected_words) > 0:
                    selected_words.pop()
            
                last_undo_clicks += 1
                build_message = ""
            
            # Remove all selected words.
            while clear_build_test.numClicks > last_clear_clicks:
                selected_words = []
                last_clear_clicks += 1
                build_message = ""
            
            # Update the sentence displayed on screen.
            built_sentence = " ".join(selected_words)
            
            # Finish the routine when Submit is clicked.
            while submit_build_test.numClicks > last_submit_clicks:
                last_submit_clicks += 1
            
                if len(selected_words) > 0:
                    build_message = ""
                    continueRoutine = False
                else:
                    build_message = "Please select at least one word."
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=sentenceBuildRoutine_Test,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                sentenceBuildRoutine_Test.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if sentenceBuildRoutine_Test.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in sentenceBuildRoutine_Test.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "sentenceBuildRoutine_Test" ---
        for thisComponent in sentenceBuildRoutine_Test.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for sentenceBuildRoutine_Test
        sentenceBuildRoutine_Test.tStop = globalClock.getTime(format='float')
        sentenceBuildRoutine_Test.tStopRefresh = tThisFlipGlobal
        thisExp.addData('sentenceBuildRoutine_Test.stopped', sentenceBuildRoutine_Test.tStop)
        mp4_build_test.setAutoDraw(False)
        mp4_build_test.stop()  # ensure movie has stopped at end of Routine
        Phase3_test.addData('word_spickle_test.numClicks', word_spickle_test.numClicks)
        if word_spickle_test.numClicks:
           Phase3_test.addData('word_spickle_test.timesOn', word_spickle_test.timesOn)
           Phase3_test.addData('word_spickle_test.timesOff', word_spickle_test.timesOff)
        else:
           Phase3_test.addData('word_spickle_test.timesOn', "")
           Phase3_test.addData('word_spickle_test.timesOff', "")
        Phase3_test.addData('word_smoodle_test.numClicks', word_smoodle_test.numClicks)
        if word_smoodle_test.numClicks:
           Phase3_test.addData('word_smoodle_test.timesOn', word_smoodle_test.timesOn)
           Phase3_test.addData('word_smoodle_test.timesOff', word_smoodle_test.timesOff)
        else:
           Phase3_test.addData('word_smoodle_test.timesOn', "")
           Phase3_test.addData('word_smoodle_test.timesOff', "")
        Phase3_test.addData('word_impo_test.numClicks', word_impo_test.numClicks)
        if word_impo_test.numClicks:
           Phase3_test.addData('word_impo_test.timesOn', word_impo_test.timesOn)
           Phase3_test.addData('word_impo_test.timesOff', word_impo_test.timesOff)
        else:
           Phase3_test.addData('word_impo_test.timesOn', "")
           Phase3_test.addData('word_impo_test.timesOff', "")
        Phase3_test.addData('word_ulpa_test.numClicks', word_ulpa_test.numClicks)
        if word_ulpa_test.numClicks:
           Phase3_test.addData('word_ulpa_test.timesOn', word_ulpa_test.timesOn)
           Phase3_test.addData('word_ulpa_test.timesOff', word_ulpa_test.timesOff)
        else:
           Phase3_test.addData('word_ulpa_test.timesOn', "")
           Phase3_test.addData('word_ulpa_test.timesOff', "")
        Phase3_test.addData('word_brank_test.numClicks', word_brank_test.numClicks)
        if word_brank_test.numClicks:
           Phase3_test.addData('word_brank_test.timesOn', word_brank_test.timesOn)
           Phase3_test.addData('word_brank_test.timesOff', word_brank_test.timesOff)
        else:
           Phase3_test.addData('word_brank_test.timesOn', "")
           Phase3_test.addData('word_brank_test.timesOff', "")
        Phase3_test.addData('word_nibrank_test.numClicks', word_nibrank_test.numClicks)
        if word_nibrank_test.numClicks:
           Phase3_test.addData('word_nibrank_test.timesOn', word_nibrank_test.timesOn)
           Phase3_test.addData('word_nibrank_test.timesOff', word_nibrank_test.timesOff)
        else:
           Phase3_test.addData('word_nibrank_test.timesOn', "")
           Phase3_test.addData('word_nibrank_test.timesOff', "")
        Phase3_test.addData('word_swoot_test.numClicks', word_swoot_test.numClicks)
        if word_swoot_test.numClicks:
           Phase3_test.addData('word_swoot_test.timesOn', word_swoot_test.timesOn)
           Phase3_test.addData('word_swoot_test.timesOff', word_swoot_test.timesOff)
        else:
           Phase3_test.addData('word_swoot_test.timesOn', "")
           Phase3_test.addData('word_swoot_test.timesOff', "")
        Phase3_test.addData('word_strat_test.numClicks', word_strat_test.numClicks)
        if word_strat_test.numClicks:
           Phase3_test.addData('word_strat_test.timesOn', word_strat_test.timesOn)
           Phase3_test.addData('word_strat_test.timesOff', word_strat_test.timesOff)
        else:
           Phase3_test.addData('word_strat_test.timesOn', "")
           Phase3_test.addData('word_strat_test.timesOff', "")
        Phase3_test.addData('word_roroto_test.numClicks', word_roroto_test.numClicks)
        if word_roroto_test.numClicks:
           Phase3_test.addData('word_roroto_test.timesOn', word_roroto_test.timesOn)
           Phase3_test.addData('word_roroto_test.timesOff', word_roroto_test.timesOff)
        else:
           Phase3_test.addData('word_roroto_test.timesOn', "")
           Phase3_test.addData('word_roroto_test.timesOff', "")
        Phase3_test.addData('word_nonoro_test.numClicks', word_nonoro_test.numClicks)
        if word_nonoro_test.numClicks:
           Phase3_test.addData('word_nonoro_test.timesOn', word_nonoro_test.timesOn)
           Phase3_test.addData('word_nonoro_test.timesOff', word_nonoro_test.timesOff)
        else:
           Phase3_test.addData('word_nonoro_test.timesOn', "")
           Phase3_test.addData('word_nonoro_test.timesOff', "")
        Phase3_test.addData('word_purpun_test.numClicks', word_purpun_test.numClicks)
        if word_purpun_test.numClicks:
           Phase3_test.addData('word_purpun_test.timesOn', word_purpun_test.timesOn)
           Phase3_test.addData('word_purpun_test.timesOff', word_purpun_test.timesOff)
        else:
           Phase3_test.addData('word_purpun_test.timesOn', "")
           Phase3_test.addData('word_purpun_test.timesOff', "")
        Phase3_test.addData('word_oran_test.numClicks', word_oran_test.numClicks)
        if word_oran_test.numClicks:
           Phase3_test.addData('word_oran_test.timesOn', word_oran_test.timesOn)
           Phase3_test.addData('word_oran_test.timesOff', word_oran_test.timesOff)
        else:
           Phase3_test.addData('word_oran_test.timesOn', "")
           Phase3_test.addData('word_oran_test.timesOff', "")
        Phase3_test.addData('word_muvu_test.numClicks', word_muvu_test.numClicks)
        if word_muvu_test.numClicks:
           Phase3_test.addData('word_muvu_test.timesOn', word_muvu_test.timesOn)
           Phase3_test.addData('word_muvu_test.timesOff', word_muvu_test.timesOff)
        else:
           Phase3_test.addData('word_muvu_test.timesOn', "")
           Phase3_test.addData('word_muvu_test.timesOff', "")
        Phase3_test.addData('undo_build_test.numClicks', undo_build_test.numClicks)
        if undo_build_test.numClicks:
           Phase3_test.addData('undo_build_test.timesOn', undo_build_test.timesOn)
           Phase3_test.addData('undo_build_test.timesOff', undo_build_test.timesOff)
        else:
           Phase3_test.addData('undo_build_test.timesOn', "")
           Phase3_test.addData('undo_build_test.timesOff', "")
        Phase3_test.addData('clear_build_test.numClicks', clear_build_test.numClicks)
        if clear_build_test.numClicks:
           Phase3_test.addData('clear_build_test.timesOn', clear_build_test.timesOn)
           Phase3_test.addData('clear_build_test.timesOff', clear_build_test.timesOff)
        else:
           Phase3_test.addData('clear_build_test.timesOn', "")
           Phase3_test.addData('clear_build_test.timesOff', "")
        Phase3_test.addData('submit_build_test.numClicks', submit_build_test.numClicks)
        if submit_build_test.numClicks:
           Phase3_test.addData('submit_build_test.timesOn', submit_build_test.timesOn)
           Phase3_test.addData('submit_build_test.timesOff', submit_build_test.timesOff)
        else:
           Phase3_test.addData('submit_build_test.timesOn', "")
           Phase3_test.addData('submit_build_test.timesOff', "")
        # Run 'End Routine' code from build_logic_test
        if trial_type == "build":
            thisExp.addData("built_sentence", built_sentence)
            thisExp.addData("build_word_count", len(selected_words))
        # the Routine "sentenceBuildRoutine_Test" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        # mark thisPhase3_test as finished
        if hasattr(thisPhase3_test, 'status'):
            thisPhase3_test.status = FINISHED
        # if awaiting a pause, pause now
        if Phase3_test.status == PAUSED:
            thisExp.status = PAUSED
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[globalClock], 
            )
            # once done pausing, restore running status
            Phase3_test.status = STARTED
        thisExp.nextEntry()
        
    # completed 1 repeats of 'Phase3_test'
    Phase3_test.status = FINISHED
    
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    # mark experiment as finished
    endExperiment(thisExp, win=win)


def saveData(thisExp):
    """
    Save data from this experiment
    
    Parameters
    ==========
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    """
    filename = thisExp.dataFileName
    # these shouldn't be strictly necessary (should auto-save)
    thisExp.saveAsWideText(filename + '.csv', delim='auto')
    thisExp.saveAsPickle(filename)


def endExperiment(thisExp, win=None):
    """
    End this experiment, performing final shut down operations.
    
    This function does NOT close the window or end the Python process - use `quit` for this.
    
    Parameters
    ==========
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    win : psychopy.visual.Window
        Window for this experiment.
    """
    # stop any playback components
    if thisExp.currentRoutine is not None:
        for comp in thisExp.currentRoutine.getPlaybackComponents():
            comp.stop()
    if win is not None:
        # remove autodraw from all current components
        win.clearAutoDraw()
        # Flip one final time so any remaining win.callOnFlip() 
        # and win.timeOnFlip() tasks get executed
        win.flip()
    # return console logger level to WARNING
    logging.console.setLevel(logging.WARNING)
    # mark experiment handler as finished
    thisExp.status = FINISHED
    # run any 'at exit' functions
    for fcn in runAtExit:
        fcn()
    logging.flush()


def quit(thisExp, win=None, thisSession=None):
    """
    Fully quit, closing the window and ending the Python process.
    
    Parameters
    ==========
    win : psychopy.visual.Window
        Window to close.
    thisSession : psychopy.session.Session or None
        Handle of the Session object this experiment is being run from, if any.
    """
    thisExp.abort()  # or data files will save again on exit
    # make sure everything is closed down
    if win is not None:
        # Flip one final time so any remaining win.callOnFlip() 
        # and win.timeOnFlip() tasks get executed before quitting
        win.flip()
        win.close()
    logging.flush()
    if thisSession is not None:
        thisSession.stop()
    # terminate Python process
    core.quit()


# if running this experiment as a script...
if __name__ == '__main__':
    # call all functions in order
    expInfo = showExpInfoDlg(expInfo=expInfo)
    thisExp = setupData(expInfo=expInfo)
    logFile = setupLogging(filename=thisExp.dataFileName)
    win = setupWindow(expInfo=expInfo)
    setupDevices(expInfo=expInfo, thisExp=thisExp, win=win)
    run(
        expInfo=expInfo, 
        thisExp=thisExp, 
        win=win,
        globalClock='float'
    )
    saveData(thisExp=thisExp)
    quit(thisExp=thisExp, win=win)
