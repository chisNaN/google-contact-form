function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ message: "hello world" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e){
  /*let e = { parameter: {
    name: 'art',
    email: 'art@oo.fr',
    lang: 'fr'
  }}
  */
  console.log(e);
  try{
    let htmlBody = '<h3>Daily Email Quota Remaining: '+MailApp.getRemainingDailyQuota()+'</h3>';
    let isEmptyField = false;
    
    for(var prop in e.parameter){
      if (e.parameter[prop].trim() == '') {
        isEmptyField = true;
        break;
      } else {
      htmlBody += '<b>'+prop+'</b>&nbsp;<span style="color: cornflowerblue;">'+e.parameter[prop]+'</span><br>';
      }
    }
    
    if(!isEmptyField) {
      const to = Session.getEffectiveUser().getEmail();
      MailApp.sendEmail({to, subject: 'My website Contact form', htmlBody }); 
    }
    const msg = isEmptyField ? 'All fields are mandatory!' : 'Thanks for contacting me.';
    const text = e.parameter.lang === 'en' ? msg : LanguageApp.translate(msg, 'en', e.parameter.lang);

    return ContentService
      .createTextOutput(JSON.stringify(text))
      .setMimeType(ContentService.MimeType.JSON);
  
  }catch(error){
    console.log(error.message)
    
     return ContentService
          .createTextOutput(JSON.stringify({ "error": error.message }))
          .setMimeType(ContentService.MimeType.JSON);
  }
}