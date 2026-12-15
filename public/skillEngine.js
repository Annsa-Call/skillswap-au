(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.SkillEngine=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){
// Every exercise and checkpoint is curated. Unknown skills never receive invented subject facts.
const domains={
'Python Programming':{
aliases:['python','python programming'],
mentor:[
'Use a small CSV of attendance records to compare a for-loop with a list comprehension before introducing classes.',
'Ask the learner to predict mutable-list changes before running append, slice and reassignment examples.',
'Walk through one traceback from the final exception line back to the calling function and reproduce the bug.',
'Pair on a function with inputs, a return value and tests for an empty list; avoid relying on print output.',
'Use a context manager to read a CSV, then show how a missing file reaches a specific exception handler.'
],
learner:[
'Read the final line of a traceback first; print the relevant variable types before changing code.',
'Build a dictionary that counts repeated course names and test it with an empty input list.',
'Write a list comprehension to filter attendance rows, then implement the same filter with a loop.',
'Parse a CSV with csv.DictReader and check how missing fields and whitespace affect your results.',
'Write three assertions for a function: a normal input, an empty input and an unexpected value.'
],
weeks:[
['Values and types','Use input conversion and type checks to calculate attendance percentages.'],['Branching and loops','Validate marks with if statements and loop over a list of records.'],['Functions and scope','Extract a grading function with arguments, return values and boundary tests.'],['Files and exceptions','Read a CSV with a context manager and catch file and conversion errors.'],['Collections and comprehensions','Group records with dictionaries and filter rows with comprehensions.'],['HTTP and JSON','Request a public JSON endpoint and inspect status codes and response fields.'],['Data cleaning','Remove duplicates, handle missing values and document any pandas transformations.'],['Debugging and Git','Reproduce a faulty input, add a regression test and commit the fix.'],['Capstone design','Sketch a CLI attendance analyzer and define expected inputs and outputs.'],['Build and validate','Implement CSV ingestion and test empty, malformed and duplicate rows.'],['Peer code review','Review naming, error handling and tests; fix one concrete finding.'],['Portfolio handoff','Write a reproducible README and include a sample run without private data.']
],
quiz:[
[
['What does a function return when execution reaches the end without a return statement?','None','An empty string','Zero','The last expression automatically','Python functions return None implicitly.'],
['Which collection is mutable and preserves insertion order?','A list','A tuple','A string','An integer','Lists can be modified after creation.'],
['What does range(1, 4) produce during iteration?','1, 2, 3','1, 2, 3, 4','0, 1, 2, 3','Only 4','The stop argument is excluded.'],
['Which expression safely checks whether a dictionary has the key name?','"name" in record','record.has("name")','name inside record','record.keys == "name"','The in operator checks dictionary keys.'],
['Why use with open(...) as f when reading a file?','It closes the file when the block exits','It makes every file immutable','It guarantees the file exists','It disables decoding errors','The context manager closes the file even when an exception occurs.']
],[
['A CSV row has an empty age. What is a robust approach before int conversion?','Check for an empty value and handle it explicitly','Convert every value blindly','Replace the whole row with zero','Catch only FileNotFoundError','An empty string raises ValueError when passed to int.'],
['An API returns a non-success status. What should happen before using its JSON as valid data?','Check the status and handle failure','Assume every response is valid','Disable all exceptions','Retry forever without a delay','Status handling avoids treating error payloads as successful results.'],
['A function changes a list passed by its caller. Why?','The function and caller reference the same mutable list','Python always copies arguments','Lists cannot be modified inside functions','The list became a tuple','Both names can refer to the same mutable object.'],
['Which test best catches a divide-by-zero edge case in an average function?','An empty input list','A list of positive integers','A list with one integer','An already sorted list','An empty list has length zero and needs an explicit behavior.'],
['What does a Git commit do after code changes are staged?','Records a snapshot in the local repository','Automatically publishes to every remote','Deletes the working directory','Installs project dependencies','A commit records staged changes locally; pushing is separate.']
],[
['A mutable default argument accumulates values across calls. What is the standard fix?','Use None and create a new list inside the function','Set the default to an empty list again','Make every caller reuse the list','Replace return with print','Default values are evaluated once at function definition.'],
['What is the most reliable first step when a parser fails on one large input?','Create a minimal input that reproduces the failure','Suppress all exceptions','Delete the failing record silently','Change unrelated formatting','A minimal reproducible case isolates the failure.'],
['Which change reduces peak memory when processing a very large text file?','Iterate over the file line by line','Call read() on the entire file','Create several copies of the content','Convert the file to one giant list','Streaming avoids loading the full file at once.'],
['How can tests make HTTP integration logic deterministic without a network?','Mock the HTTP client and return controlled responses','Depend on a public endpoint staying online','Skip error-path tests','Hardcode a real access token','A mock allows repeatable success and failure cases.'],
['A path supplied by a user should stay inside a designated directory. What should be checked?','Resolve the path and verify it remains inside the allowed root','Only check that it ends in .csv','Assume a relative path is always safe','Remove the file extension','Resolved-path validation can detect traversal outside the root.']
]]},
'Graphic Designing':{
aliases:['graphic design','graphic designing'],
mentor:['Run a three-second squint test on a flyer and ask which element attracts attention first.','Overlay a baseline grid on a poster and explain why aligned edges read as a single system.','Compare two type pairings at actual phone size before adding shadows or decorative treatments.','Ask for grayscale and color proofs to separate contrast problems from palette preference.','Inspect a print-ready PDF for bleed, crop marks and raster resolution before handoff.'],
learner:['Rebuild an event flyer with two typefaces and a three-color palette before adding effects.','Test visual hierarchy by blurring a draft and checking whether the headline remains dominant.','Align a poster’s text and image edges to the same grid instead of positioning each element by eye.','Export a logo as SVG and a print proof as PDF; compare sharpness at large scale.','Check text contrast against its actual background, including image areas and overlays.'],
weeks:[['Hierarchy','Rank the message, date and venue; test legibility with a squint test.'],['Typography','Pair two typefaces and adjust weight, line length and spacing.'],['Color and contrast','Build a three-color palette and test readable foreground contrast.'],['Grid and alignment','Lay out a flyer on a consistent column and baseline grid.'],['Identity system','Create a small identity with wordmark, colors and spacing rules.'],['Poster layout','Build two poster variants with distinct but consistent hierarchy.'],['Image editing','Mask an image non-destructively and match its contrast to the layout.'],['Export specifications','Prepare screen and print versions; inspect bleed and file formats.'],['Campaign brief','Define audience, deliverables and an event campaign concept.'],['Campaign production','Create a coordinated poster, social card and directional sign.'],['Peer design audit','Run hierarchy, contrast and alignment checks; revise the weakest element.'],['Case study delivery','Document the brief, iterations and final assets in a portfolio case study.']],
quiz:[
[
['What is visual hierarchy in a poster?','The order in which elements attract attention','The number of colors used','The file size of the export','A mandatory centered layout','Hierarchy directs attention using size, contrast and placement.'],
['Which format is appropriate for a scalable flat logo?','SVG','JPEG','A low-resolution screenshot','A flattened thumbnail','SVG stores vector shapes that scale without pixelation.'],
['What does bleed provide in print?','Artwork extending beyond the trim edge','Extra contrast in a headline','A screen color profile','An image compression setting','Bleed prevents unprinted slivers when cutting varies.'],
['Why use a layout grid?','To align elements consistently','To force every item into the center','To eliminate all whitespace','To replace the need for hierarchy','A grid supplies repeatable alignment and spacing.'],
['Which choice best improves small body-text legibility?','Adequate contrast and readable size','Tighter letter spacing at every size','A decorative display face for all copy','Text placed over a busy image without treatment','Readable size and contrast directly affect legibility.']
],[
['A headline vanishes over a photograph. What is the best first fix?','Add a controlled contrast treatment behind the text','Add more tiny captions','Lower headline opacity','Increase image detail behind the letters','A scrim, crop or solid area can restore text contrast.'],
['A logo appears blurry when enlarged. What source should you seek?','The original vector artwork','A screenshot of the logo','A more compressed JPEG','A smaller thumbnail','Vector artwork preserves geometric edges at multiple sizes.'],
['Why review an export at final physical size?','It reveals actual type size and image sharpness','It automatically corrects all colors','It removes the need for a proof','It turns a raster image into a vector','Final-size review exposes details hidden by zooming.'],
['A composition feels disorganized despite attractive elements. What should be checked first?','Alignment and spacing relationships','The number of export formats','The monitor brand','Whether every element has a shadow','Alignment and spacing establish structure.'],
['Which change most directly separates a headline from supporting text?','Use a clear size and weight contrast','Use the same size and weight everywhere','Add unrelated colors to every word','Reduce all spacing to zero','Distinct roles make the information order clear.']
],[
['A print shop reports a white sliver on a trimmed edge. Which source-file issue is most likely?','Artwork did not extend into the bleed','The headline used bold type','The file used layers','The document had a grid','Artwork beyond the trim accommodates cutting variation.'],
['A palette passes contrast checks on a flat background but fails over photos. What should be evaluated?','The actual foreground-background combinations in each image region','Only the logo color in isolation','The document filename','The total number of shapes','Contrast must be checked where text is actually placed.'],
['A brand lockup must work at tiny and large sizes. What is the best strategy?','Create and test a simplified small-size variant','Add more detail to the small version','Export one low-resolution image for every use','Stretch the logo to fill each space','A simplified variant preserves recognition at small sizes.'],
['When importing an image for print, what determines effective resolution?','Pixel dimensions relative to its placed physical size','The filename extension alone','The number of layers in the layout','The color of the page background','A given pixel count spread over a larger print size yields lower effective resolution.'],
['Two poster variants are being compared. Which critique is most actionable?','The event date is hard to find; increase its contrast and alignment','Make it pop without specifying why','Use more effects everywhere','Change the font randomly','An observable problem plus a targeted revision guides iteration.']
]]},
'Web Development':{
aliases:['web development','web developer','frontend development'],
mentor:['Ask the learner to build a semantic form with labels before adding any layout styles.','Use browser devtools to trace one click from an event listener to a DOM update.','Compare mobile and desktop layouts at 390 pixels and inspect horizontal overflow.','Demonstrate keyboard focus order and fix a control that is unreachable without a mouse.','Review one fetch call for loading, failure and empty-result states before polishing the card.'],
learner:['Create a form with explicit labels and verify it can be completed using only a keyboard.','Use the Network panel to inspect a failed fetch response before changing JavaScript.','Build a responsive grid that collapses at a narrow viewport without horizontal scrolling.','Use textContent for untrusted text and observe how it differs from innerHTML.','Write an input validation case for a blank string and show a useful inline error.'],
weeks:[['Semantic HTML','Build a labeled form and a navigable page structure.'],['CSS layout','Use flex and grid for a responsive two-column layout.'],['JavaScript state','Update a list through events without reloading the page.'],['Forms and validation','Validate empty values and associate errors with their fields.'],['HTTP and fetch','Fetch JSON and handle loading, empty and failure states.'],['Responsive interfaces','Test navigation and cards at desktop and mobile widths.'],['Accessibility and safety','Check keyboard focus, contrast and safe rendering of user text.'],['Debugging and Git','Use devtools to isolate a failing interaction and commit a fix.'],['Capstone planning','Define user flows and a data model for a small web tool.'],['Capstone implementation','Build the core workflow with persisted demo state.'],['Peer interface audit','Test keyboard navigation and edge cases; fix observed failures.'],['Deployment handoff','Document setup and verify the deployed workflow in a fresh session.']],
quiz:[
[
['Which HTML element provides a native label for a form control?','label','div','span','section','A label associated with an input provides its accessible name.'],
['Which CSS layout tool is designed for two-dimensional rows and columns?','CSS Grid','A text shadow','A font family','A border radius','Grid defines rows and columns together.'],
['Which DOM property inserts untrusted text without interpreting HTML tags?','textContent','innerHTML','outerHTML','insertAdjacentHTML','textContent treats markup characters as text.'],
['What does event.preventDefault() do in a submit handler?','Stops the browser’s default form submission','Removes all event listeners','Deletes form values','Makes the form automatically valid','It prevents the default browser action for that event.'],
['What does a responsive viewport meta tag help mobile browsers do?','Use the device width for layout','Encrypt all requests','Load JavaScript faster','Make every image a vector','It avoids a simulated wide desktop viewport on mobile.']
],[
['A fetch call resolves with HTTP 404. What should the client check?','response.ok or the status code','Only whether fetch returned a promise','The color of the browser tab','Whether the CSS loaded','HTTP error statuses do not necessarily reject the fetch promise.'],
['A mobile page scrolls sideways. What is a useful first diagnostic?','Inspect elements wider than the viewport','Increase the viewport width','Hide every button','Remove all form labels','An overflowing child often causes horizontal scrolling.'],
['What is the purpose of an aria-live status region?','Announce relevant dynamic updates to assistive technology','Automatically validate forms','Hide a region from everyone','Replace native button behavior','A live region can announce updates without moving focus.'],
['A button submits a form unexpectedly. Which attribute makes it an ordinary action button?','type="button"','type="submit"','role="form"','method="button"','A button inside a form defaults to submit unless its type is specified.'],
['How should a loading state be handled after a failed request?','Clear loading and show a useful error','Leave the spinner indefinitely','Show success regardless of response','Reload the page repeatedly','Failure should resolve the loading state and explain the problem.']
],[
['How should a client handle two overlapping searches where the older response arrives last?','Cancel or ignore stale responses','Always show whichever response arrives last','Disable all validation','Store every response as HTML','A request identifier or AbortController prevents stale results replacing new ones.'],
['What makes client-only access checks insufficient for private data?','A user can bypass client code and call the server directly','CSS is cached','HTML cannot contain buttons','Browsers cannot store state','Authorization must be enforced on the server for each protected action.'],
['A single-page app rerenders after every keystroke. What can preserve usability?','Preserve focus and selection or update only the results region','Remove keyboard input','Use synchronous network calls','Replace the input with an image','Keeping focus and selection prevents interrupted typing.'],
['Which approach reduces layout shift when an image loads?','Reserve its aspect ratio or dimensions','Hide all text until it loads','Remove the viewport meta tag','Set every image to an unknown size','Reserved space reduces content movement.'],
['Why should a secret never be placed in browser JavaScript?','Users can inspect downloaded client code','JavaScript cannot send network requests','A minifier encrypts the secret','CSS automatically reveals all server files','Browser-delivered code is visible to users.']
]]},
'Video Editing':{
aliases:['video editing','video editor'],
mentor:['Use a 30-second interview to demonstrate a J-cut and explain why audio can precede the image.','Ask the learner to cut one action on motion, then compare the visual jump frame by frame.','Match two clips using white balance and exposure before applying a stylized grade.','Review an export for dialogue peaks, caption readability and aspect ratio on a phone.','Create a labeled media folder and relink one moved clip to teach project organization.'],
learner:['Trim an interview by removing pauses while keeping natural breaths and room tone.','Place a J-cut between two shots and listen without watching to check continuity.','Compare source frame rate with timeline settings before exporting a short montage.','Balance dialogue against background audio and listen on both headphones and a phone.','Add high-contrast captions inside the safe area and verify timing at normal playback speed.'],
weeks:[['Media organization','Create bins for footage, audio and exports; relink a moved file.'],['Cuts and timeline','Assemble a short sequence and trim on action.'],['Audio fundamentals','Adjust dialogue levels and use room tone to smooth a cut.'],['Titles and captions','Build readable captions and keep them within safe margins.'],['Continuity editing','Use J-cuts and L-cuts to connect interview shots.'],['Color correction','Match exposure and white balance across two clips.'],['Sound and pacing','Balance music under speech and compare two edit rhythms.'],['Export troubleshooting','Check aspect ratio, frame rate and playback artifacts.'],['Capstone storyboard','Plan a 60-second campus explainer with shot and audio lists.'],['Rough cut','Assemble footage, dialogue and captions into a complete cut.'],['Peer edit review','Review pacing, audio intelligibility and continuity; revise.'],['Final export','Deliver a correctly sized video and document project settings.']],
quiz:[
[
['What is a J-cut?','Audio from the next shot begins before its picture','Video from the next shot begins after its audio ends','A transition that always uses a wipe','A way to increase resolution','A J-cut introduces incoming audio before the visual cut.'],
['What is the purpose of room tone?','Smooth audio continuity between dialogue edits','Sharpen the image','Change the frame rate','Replace all dialogue','Matching ambient sound can hide abrupt audio changes.'],
['Which setting controls the shape of the displayed frame?','Aspect ratio','Audio sample rate','Font weight','Folder name','Aspect ratio describes the frame width-to-height relationship.'],
['Why organize footage into named bins?','To find and relink source media more reliably','To change the camera sensor','To remove the need for backups','To guarantee color accuracy','Clear organization reduces searching and relinking errors.'],
['What should captions prioritize?','Readable size, contrast and timing','Maximum words on screen at once','Placement outside the frame','A different font on every line','Captions need enough contrast and time to read.']
],[
['Two camera angles look different in an interview. What is a useful first correction?','Match exposure and white balance','Add the same strong effect without checking','Change the audio sample rate','Lower caption contrast','Basic shot matching precedes a creative grade.'],
['Dialogue disappears under background audio. What is the best first adjustment?','Lower background audio and check speech intelligibility','Increase every track equally','Remove the speaker from the frame','Increase video resolution','Reducing competing audio helps dialogue remain clear.'],
['A cut between two takes feels abrupt even with clean images. What should you inspect?','Ambient sound and audio timing around the cut','Only the project filename','The number of folders','Only the frame border','A change in room tone or audio timing can make a visual cut feel abrupt.'],
['A clip appears offline after a folder was moved. What usually restores it?','Relink the media to its new path','Increase text size','Add a fade to black','Change the export codec first','Relinking reconnects the project to moved source media.'],
['A portrait reel is cropped unexpectedly. What should be checked first?','Sequence aspect ratio and clip framing','The speaker’s font choice','Keyboard layout','The number of audio tracks','Mismatched sequence dimensions can crop the image.']
],[
['A long interview drifts out of sync after editing. Which mismatch should be investigated?','Source frame rate or variable-frame-rate footage versus timeline settings','Only the title color','The order of media folders','Whether captions use sentence case','Variable or mismatched frame timing can cause sync problems.'],
['Why is non-destructive color adjustment useful?','It preserves the source and lets corrections be revised','It increases sensor resolution','It guarantees all screens match','It removes the need to save a project','Non-destructive adjustments can be changed without rewriting the original media.'],
['A cut on motion still jumps noticeably. What should be compared?','The position and direction of the action on both sides of the cut','The file extension of the music','The color of the timeline','The number of caption lines','Matching action and direction improves continuity.'],
['An export has readable captions on desktop but clipped text on a phone. What should be reviewed?','Caption placement within device-safe margins','The editor’s window position','The number of bins','The project creation date','Platform overlays and crop areas can cover edge-positioned captions.'],
['What is a good way to diagnose an audio peak?','Inspect meters and listen around the exact peak','Increase all tracks by the same amount','Apply heavy compression without listening','Delete all ambient sound','Meters and listening identify which source creates the peak.']
]]},
'UI/UX Design':{
aliases:['ui/ux design','ui design','ux design','user experience design'],
mentor:['Run a five-second task test on a form and ask the learner to identify the primary action.','Compare an empty state with a populated state and check that each offers a clear next action.','Trace one keyboard path through a modal and return focus to the trigger when it closes.','Ask the learner to map one user goal into states: loading, success, empty and error.','Review a prototype at mobile width and measure whether tap targets and labels remain usable.'],
learner:['Sketch the same task as a three-step flow and as a single screen; compare decision points.','Write a specific empty-state action that helps the user create their first item.','Test keyboard focus on a form and note where the visible indicator disappears.','Replace a vague button label with the exact action, then run a quick comprehension test.','Create a component with default, disabled, loading, error and success states.'],
weeks:[['User goals','Interview a peer about a single task and document the observed pain point.'],['Flows and hierarchy','Map the shortest path from entry to successful task completion.'],['Wireframes','Sketch mobile and desktop layouts with one primary action.'],['Components and states','Define default, loading, empty, error and success states.'],['Prototype a workflow','Connect screens and test the primary task with a peer.'],['Accessibility review','Check focus order, labels, target sizes and readable contrast.'],['Design iteration','Revise a confusing step using evidence from a task test.'],['Handoff and tokens','Document component spacing, typography and behavior.'],['Capstone brief','Define an audience, task and measurable usability outcome.'],['Build the prototype','Create a complete interactive flow with realistic sample content.'],['Peer usability audit','Observe a peer completing the task and record where they hesitate.'],['Case study','Explain the problem, design decisions, test findings and revisions.']],
quiz:[
[
['What is an empty state?','The interface shown when a view has no items','A broken CSS file','A hidden browser tab','A page without a title','A useful empty state explains the situation and offers a next step.'],
['Why should inputs have visible labels?','Users can identify the requested information','They replace all validation','They guarantee a network response','They prevent every typing error','Labels communicate the purpose of a control.'],
['What does a visible focus indicator help with?','Finding the currently focused control during keyboard use','Compressing images','Changing the page URL','Removing the need for labels','Keyboard users need to see where focus is.'],
['What is a primary action?','The main action supporting the current user goal','Every clickable element styled identically','A background illustration','A browser setting','A primary action should be clear in the current context.'],
['Which prototype state should explain a failed request?','An error state with a useful next step','A success state','A decorative state','A permanently blank state','Error states should communicate failure and recovery.']
],[
['A user cannot identify what a button does. What is the most targeted fix?','Use a specific action label and test comprehension','Add more decorative icons','Reduce the text contrast','Move the button randomly','A specific verb and object communicate the result.'],
['A form error appears only as a red border. What should be added?','A text message associated with the field','A second red border','A color-only legend','An automatic page reload','Text makes the error understandable without relying only on color.'],
['After closing a modal, where should keyboard focus generally return?','To the control that opened it','To the browser address bar','To an unrelated footer link','Nowhere','Returning focus preserves the user’s navigation context.'],
['What evidence best identifies where a task flow is confusing?','Observe a participant attempting the task','Choose the designer’s favorite color','Count all decorative elements','Measure only the page file size','Observed hesitation and errors reveal actual friction.'],
['Why include a loading state?','It tells users an operation is in progress','It guarantees every request succeeds','It eliminates all network delays','It replaces error handling','Feedback prevents users from assuming the interface is unresponsive.']
],[
['A usability test has three participants and two fail the same task. What is a defensible conclusion?','Investigate the observed issue; do not claim population-wide rates','Exactly two-thirds of all users will fail','The design is statistically proven unusable for everyone','Ignore the failures because the sample is small','Small tests reveal issues but do not justify precise population estimates.'],
['A destructive action is easy to trigger accidentally. Which design change best reduces risk?','Add a clear confirmation and describe the consequence','Make the control visually larger without a label','Hide the action in an unrelated form','Use color alone to communicate the consequence','A specific confirmation gives users a chance to avoid unintended loss.'],
['A screen-reader user receives no feedback after saving. What should be checked?','Whether the success message is announced through an appropriate status region','Whether the logo is centered','Whether the page uses a dark background','Whether the browser has a large cache','Dynamic feedback needs an accessible announcement strategy.'],
['What is the strongest reason to maintain component states in a design system?','Consistent behavior across success, error and interaction states','It guarantees the product has no bugs','It removes the need for user research','It forces every screen to look identical','Explicit states reduce inconsistent behavior across contexts.'],
['A task takes many steps because users repeatedly re-enter known information. What should be considered?','Preserve or prefill existing information with appropriate user control','Add more confirmation screens','Remove all field labels','Force the user to memorize previous answers','Reducing redundant input lowers friction while preserving user control.']
]]},
'Digital Marketing':{
aliases:['digital marketing','digital marketer'],
mentor:['Map a campus event goal to one measurable registration action before choosing a channel.','Review a campaign URL and explain how consistent UTM parameters distinguish sources.','Compare two landing-page headlines while holding the audience and primary action constant.','Ask the learner to identify whether an engagement metric actually measures the campaign goal.','Audit a sample email for a clear subject, accessible call to action and appropriate consent.'],
learner:['Create a campaign brief naming one audience, one outcome and the action that measures it.','Tag two sample links with distinct UTM source values and verify the resulting URL parameters.','Compare two landing-page headlines against the same audience and conversion action.','Build a small content calendar linking each post to an event-registration step.','Inspect a campaign report for missing denominators before calculating any conversion rate.'],
weeks:[['Campaign goals','Define a campus audience, desired action and baseline metric.'],['Audience and message','Map a user need to a clear, relevant campaign message.'],['Channels and content','Draft a short content calendar for two suitable channels.'],['Tracking basics','Build consistent tagged links and define conversion events.'],['Landing-page testing','Compare headlines and calls to action for the same goal.'],['Analytics interpretation','Calculate conversion rates using consistent denominators.'],['Campaign iteration','Review a mock report and identify one evidence-based revision.'],['Consent and accessibility','Check opt-in language, readable content and link clarity.'],['Capstone brief','Plan a launch for a fictional student workshop.'],['Campaign assets','Create sample posts, tagged links and a landing-page outline.'],['Peer campaign audit','Review audience fit, tracking and accessibility with a partner.'],['Campaign case study','Present assumptions, results from mock data and next steps.']],
quiz:[
[
['What is a conversion in a campaign?','A defined user action relevant to the campaign goal','Every page view regardless of the goal','A color palette','A browser tab','A conversion is the chosen action, such as a completed registration.'],
['What does a UTM source parameter identify?','The traffic source associated with a tagged link','The user’s password','The visitor’s device battery','The size of an image','UTM source is used to label where traffic originated.'],
['What makes a call to action clear?','It names the action the user can take','It uses vague text with no context','It hides the destination','It contains only decorative icons','Specific action language helps users understand the next step.'],
['Why define an audience before creating content?','To align the message and channel with the people reached','To avoid having a campaign goal','To guarantee every post succeeds','To replace measurement','Audience needs influence useful messages and channels.'],
['What should an email signup include?','A clear indication of what the user is agreeing to','An invisible preselected consent control','An unrelated form title','A misleading subject line','People should understand and control the communications they opt into.']
],[
['A page has 200 visits and 20 registrations. What is its visit-to-registration rate?','10%','1%','20%','40%','20 divided by 200 equals 0.10, or 10%.'],
['Two campaign links both use the same UTM source by mistake. What is the likely effect?','Their traffic may be grouped under the same source label','All visitors become anonymous to the browser','The landing page becomes inaccessible','The content automatically changes','Identical tracking labels make source-level distinction harder.'],
['A post has many views but few registrations. What should you check first?','The relevance of the audience, message and registration path','Only the number of colors in the post','The operating system of the author','Whether the headline contains an emoji','Views alone do not show whether the right audience completed the goal.'],
['What makes a headline comparison more interpretable?','Keep the audience and primary action consistent','Change audience, channel and offer at the same time','Choose the winner before collecting observations','Compare posts with unrelated goals','Holding important factors stable helps isolate the headline change.'],
['Why verify tagged links before publication?','To ensure they open the intended page and carry the expected parameters','To increase the image resolution','To disable analytics','To change the sender’s password','A broken or incorrectly tagged link undermines both access and measurement.']
],[
['A conversion rate rises while the number of conversions falls. Which explanation is possible?','Visits fell proportionally more than conversions','The numerator and denominator must both have risen','A rate cannot rise when counts fall','The report must be fraudulent','A ratio can rise when the denominator decreases more sharply.'],
['A test changes both headline and audience at once. What is the main interpretation problem?','The effect of the headline is confounded with the audience change','The campaign has too few colors','The URL cannot contain parameters','The data must always be deleted','Multiple simultaneous changes make attribution ambiguous.'],
['A campaign report counts clicks but not completed registrations. What is missing for the stated goal?','A measured registration event','More decorative graphics','A second page title','A different browser font','The campaign outcome must be instrumented at the actual completion point.'],
['A sample campaign has only a few conversions. How should results be presented?','Describe the small sample and avoid strong causal claims','Claim a universal improvement','Treat every fluctuation as conclusive','Remove the denominator','Small samples make precise or causal claims unreliable.'],
['Why should campaign tracking avoid including personal identifiers in URLs?','URLs can be logged or shared beyond the intended recipient','UTM parameters require a password','Browsers cannot open such links','A URL automatically deletes itself','URLs can appear in logs, history and referrer data.']
]]},
'Data Science':{
aliases:['data science','data analysis'],
mentor:['Use a small attendance dataset to show how missing values differ from genuine zeros.','Ask the learner to split training and test data before computing preprocessing statistics.','Compare a mean and median on a dataset with one extreme value to explain skew.','Walk through a confusion matrix and connect false positives to a concrete decision.','Have the learner reproduce one pandas transformation and validate the number of resulting rows.'],
learner:['Inspect column types and missing-value counts before calculating an average from a CSV.','Create a train-test split before fitting a scaler to prevent information leakage.','Plot a distribution and compare the mean and median after adding one extreme value.','Compute precision and recall from a small confusion matrix by hand, then verify in code.','Check for duplicate IDs before joining two tables and compare row counts before and after.'],
weeks:[['Data inspection','Load a CSV and identify types, missing fields and duplicates.'],['Descriptive statistics','Compare mean, median and spread on a skewed dataset.'],['Visualization','Choose a chart and label axes to answer a specific question.'],['Cleaning fundamentals','Handle missing values with a documented rule and validate counts.'],['Joins and grouping','Join tables on IDs and check for unexpected row multiplication.'],['Train-test separation','Split data before fitting transforms and document the evaluation goal.'],['Model evaluation','Interpret a confusion matrix, precision and recall for a scenario.'],['Reproducible workflows','Record assumptions and verify transformations with assertions.'],['Capstone question','Define a measurable question and identify a suitable sample dataset.'],['Analysis and modeling','Prepare data, establish a baseline and evaluate on held-out rows.'],['Peer data audit','Review leakage, missing values and limitations with a partner.'],['Portfolio report','Present methods, evidence and limitations without exposing personal data.']],
quiz:[
[
['Which statistic is less affected by a single extreme value?','Median','Mean','Sum','Maximum','The median is determined by the middle ordered observation.'],
['What does a missing value represent?','A value that is not recorded or available','Always the number zero','Always an outlier','A guaranteed duplicate row','Missingness should not automatically be treated as zero.'],
['Why label axes on a chart?','To make the variables and units interpretable','To increase the number of data points','To remove outliers automatically','To train a model','Axis labels explain what the visual encodes.'],
['What does a histogram show?','The distribution of a numeric variable across bins','The source code of a model','An authentication token','A database password','A histogram groups observations into ranges.'],
['Why check data types after loading a CSV?','Numbers or dates may have been parsed as text','Types can never affect calculations','Every column must be a string','Data types replace data cleaning','Incorrect types can break calculations and comparisons.']
],[
['Why split training and test data before fitting a scaler?','To avoid using information from the test set during training','To increase the number of columns','To guarantee a perfect model','To remove all missing data automatically','Fitting on test data leaks evaluation information.'],
['A join unexpectedly doubles the row count. What should be checked?','Duplicate keys on the joined columns','Only the chart title','The monitor resolution','The order of the notebook cells alone','Duplicate join keys can produce multiple matching rows.'],
['Which metric is true positives divided by all predicted positives?','Precision','Recall','Accuracy','Median','Precision measures how many positive predictions are correct.'],
['A dataset has a highly imbalanced target. Why can accuracy be misleading?','A majority-class predictor can score highly without finding rare cases','Accuracy is always zero','Accuracy measures only false positives','Class imbalance changes all labels to missing','High accuracy can hide poor minority-class performance.'],
['What is a reasonable first check after dropping missing rows?','Compare row counts and assess which records were removed','Assume the remaining data is representative','Delete the original dataset','Skip documenting the rule','Dropping rows can change the data distribution.']
],[
['A feature is computed using information recorded after the outcome. What risk does it create?','Target leakage','Lower image resolution','A syntax highlight error','A guaranteed unbiased estimate','Using future information can make evaluation unrealistically optimistic.'],
['Why evaluate a model against a simple baseline?','To determine whether added complexity improves on a basic approach','To avoid separating training and test data','To guarantee a causal interpretation','To remove all uncertainty','A baseline gives context for whether a model adds useful predictive value.'],
['A model performs well on training data and poorly on held-out data. What should be investigated?','Overfitting and distribution differences','Only the notebook font','The number of folders','The color of the plot legend','A large train-test gap can signal overfitting or dataset shift.'],
['Why might a random split be inappropriate for time-ordered forecasting?','Training rows may contain information from after test rows','A random split always removes all observations','Dates cannot be stored in a table','Forecasting never needs evaluation','Evaluation should reflect the direction of time to reduce leakage.'],
['What does recall measure for a positive class?','True positives divided by actual positives','True positives divided by predicted positives','Correct negatives divided by all rows','The median prediction','Recall measures how many actual positive cases are found.']
]]}
};
// Extra field-specific coaching extends the original curated banks.
const more={
'Python Programming':{mentor:['Ask the learner to turn a repeated block into a function and add a test for an empty input.','Compare two ways to handle a missing CSV column and explain when to raise an exception.','Trace a list mutation through two variables that reference the same object.'],learner:['Use enumerate to report the line number of an invalid row in a CSV import.','Replace a broad except block with a specific exception and verify the traceback.','Write a small function that counts words, then test mixed case and punctuation.']},
'Graphic Designing':{mentor:['Review a flyer in grayscale to identify weak contrast before choosing accent colors.','Ask the learner to align text and images to a common grid, then compare against the original.','Compare the readability of two type scales at mobile poster size.'],learner:['Set up a poster with a baseline grid and align its heading, date and venue to consistent columns.','Export the same flyer as PNG and PDF, then compare text sharpness at full size.','Use whitespace to separate the main event details before adding decorative elements.']},
'Web Development':{mentor:['Inspect a form with browser devtools and explain how its label connects to its input.','Demonstrate a keyboard-only route through a modal, including where focus returns on close.','Ask the learner to reproduce and fix a layout overflow at a narrow viewport.'],learner:['Use devtools to find the element causing horizontal overflow at a 375-pixel viewport.','Build a form with a label, required field and visible error message, then test it with a keyboard.','Fetch a local JSON file and show distinct loading, success and failure states.']},
'Video Editing':{mentor:['Compare two cuts of the same dialogue and explain how reaction shots affect pacing.','Show how room tone can bridge a dialogue cut without an audible gap.','Ask the learner to match the brightness of two adjacent clips using a waveform monitor.'],learner:['Cut a 20-second sequence to a clear beginning, action and reaction without using transitions.','Normalize dialogue levels, add room tone and check the result through headphones.','Export a short clip in two resolutions and compare text legibility on a phone.']},
'UI/UX Design':{mentor:['Observe a partner completing a task without prompting and record where they hesitate.','Compare two screen layouts using a single primary action and an explicit visual hierarchy.','Review an error message for what happened, how to recover and where focus goes next.'],learner:['Sketch a three-step user flow and mark the point where a user could make an error.','Test your form using only a keyboard and record any missing focus indicator.','Create an empty state that explains the next action without relying on an icon alone.']},
'Digital Marketing':{mentor:['Use one campaign goal to distinguish an impression metric from a completed action.','Ask the learner to tag two sample links consistently and explain how to compare their sources.','Review a campaign report for its denominator before discussing the conversion rate.'],learner:['Draft two headlines for the same audience and action, changing only the headline variable.','Calculate registrations divided by visits for a sample campaign and state the denominator.','Check a tagged campaign link opens the intended page and retains its source parameters.']},
'Data Science':{mentor:['Ask the learner to compare row counts before and after joining tables with duplicate keys.','Demonstrate how fitting a scaler before a train-test split leaks information.','Use a confusion matrix to explain the trade-off between precision and recall.'],learner:['Check a CSV for duplicate identifiers and missing values before grouping its rows.','Create a train-test split before fitting any preprocessing steps to the training data.','Compute precision and recall from a small confusion matrix and verify both denominators.']}
};
const clean = (v,n=150) => String(v ?? "").trim().slice(0,n);
  // Explicit aliases; only unique, close typo corrections are automatic.
  const aliases = {
    "Python Programming": ["python", "py", "python dev", "python developer", "python programming", "python programmer"],
    "Graphic Designing": ["graphic design", "graphic designing", "graphic designer", "graphics design", "graphics designer"],
    "Web Development": ["web dev", "web developer", "web develop", "web development"],
    "Video Editing": ["video edit", "video editor", "video editing", "video editting"],
    "UI/UX Design": ["ui ux", "ui ux design", "ui ux designer", "ui/ux design", "ui/ux designer"],
    "Digital Marketing": ["digital market", "digital marketing", "digital marketer"],
    "Data Science": ["data science", "data scientist"]
  };
  const key = v => clean(v, 100).toLowerCase().replace(/[!?.,;:'"()[\]{}<>]/g, " ").replace(/\s+/g, " ").trim();
  const stem = v => key(v).split(" ").map(w => {
    if (w === "dev") return "develop";
    if (w === "prog") return "program";
    if (w.length > 5) return w.replace(/ing$/, "").replace(/(ment|er|or)$/, "").replace(/([a-z])\1$/, "$1");
    return w;
  }).join(" ");
  function distance(a,b) {
    if (Math.abs(a.length-b.length)>2) return 3;
    let prev=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++) {let row=[i]; for(let j=1;j<=b.length;j++) row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1)); prev=row;}
    return prev[b.length];
  }
  function normalizeSkill(value) {
    const k=key(value); if (!k || !/[\p{L}\p{N}]/u.test(k)) return "";
    const entries=Object.entries(aliases).flatMap(([canonical,items])=>items.map(x=>[key(x),canonical]));
    const exact=entries.find(([a])=>a===k); if(exact) return exact[1];
    const stemmed=entries.filter(([a])=>stem(a)===stem(k));
    if(stemmed.length && new Set(stemmed.map(x=>x[1])).size===1) return stemmed[0][1];
    if(k.length>=7) {
      const close=entries.map(([a,c])=>({d:distance(k,a),c})).filter(x=>x.d<=2);
      if(close.length){let best=Math.min(...close.map(x=>x.d)), names=[...new Set(close.filter(x=>x.d===best).map(x=>x.c))]; if(names.length===1)return names[0];}
    }
    return k.replace(/\b[\p{L}]/gu, c=>c.toUpperCase()).slice(0,50);
  }
  function skillsMatch(a,b) {
    let x=normalizeSkill(a),y=normalizeSkill(b); if(!x||!y)return false;
    const akey=key(x), bkey=key(y);
    if (akey===bkey || stem(x)===stem(y)) return true;
    // Only long, similarly sized labels with a shared prefix receive typo tolerance.
    return Math.min(akey.length,bkey.length)>=8 && akey.slice(0,2)===bkey.slice(0,2)
      && distance(akey,bkey)<=2 && distance(akey,bkey)/Math.max(akey.length,bkey.length)<=0.2;
  }
const normalize=x=>String(x||'').trim().toLowerCase().replace(/\s+/g,' ');
function resolve(skill){
  const canonical=normalizeSkill(skill);
  return Object.keys(domains).find(name=>normalize(name)===normalize(canonical) || domains[name].aliases.some(a=>normalize(a)===normalize(canonical)))||null;
}
function coach(skill,role){
  const name=resolve(skill);
  if(name) { const type=role==='mentor'?'mentor':'learner'; return [...domains[name][type], ...more[name][type]]; }
  const subject=normalizeSkill(skill); if(!subject)return [];
  return role==='mentor' ? [
    `Break ${subject} into a 15-minute demonstration and a hands-on mini-drill.`,
    `Ask your partner to describe their goal for ${subject}, then agree on one example to work through.`,
    `Demonstrate one small ${subject} task, then ask your partner to repeat it while explaining each step.`,
    `Review one piece of your partner’s ${subject} work together and name one concrete improvement to try.`,
    `End the ${subject} session by agreeing on a small deliverable to review next time.`
  ] : [
    `Choose one small ${subject} task and ask your partner to demonstrate it before trying it yourself.`,
    `Explain the steps of one ${subject} example back to your partner and note where you need clarification.`,
    `Bring one example of ${subject} work to your session and ask for specific feedback.`,
    `Try a short ${subject} exercise, record what happened, and compare your approach with your partner’s.`,
    `Choose one concrete ${subject} result to show your partner at your next session.`
  ];
}
function syllabus(skill){const name=resolve(skill);if(!name)return [];return domains[name].weeks.map(([title,description],i)=>({id:'week-'+(i+1),title,description,done:false}));}
function quiz(skill,tier){const name=resolve(skill),level=['easy','medium','hard'].indexOf(String(tier).toLowerCase());if(!name||level<0)return [];return domains[name].quiz[level].map((row,i)=>{const [question,answer,...tail]=row;const explanation=tail.pop(),options=[...tail];const answerIndex=(i+level)%4;options.splice(answerIndex,0,answer);return {question,options,answerIndex,explanation};});}
return {resolve,coach,syllabus,quiz,normalizeSkill,skillsMatch,skills:Object.keys(domains)};});
