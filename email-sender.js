var nodemailer = require('nodemailer');
var transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'varafe1105@roastic.com',
        pass: 'yourpassword'
    }
});

transporter.sendMail({
    from: 'varafe1105@roastic.com',
    to: 'armeldehe878@gmail.com',
    subject: 'Test Email',
    text: 'This is a test email sent from Node.js'
},(err,info)=>{
    if(err){
        console.log("Error occurred: " + err.message);
    } else {
        console.log("Email sent successfully: " + info.response);
    }
})
    