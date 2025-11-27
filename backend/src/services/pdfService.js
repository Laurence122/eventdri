const pdf = require('pdfkit');
const fs = require('fs');

const generateCertificate = (certificateData) => {
    const doc = new pdf();
    const filePath = `./certificates/${certificateData.id}_certificate.pdf`;

    doc.pipe(fs.createWriteStream(filePath));

    doc.fontSize(25).text('Barangay Certificate', { align: 'center' });
    doc.moveDown();
    doc.fontSize(16).text(`Certificate ID: ${certificateData.id}`);
    doc.text(`Name: ${certificateData.name}`);
    doc.text(`Date of Birth: ${certificateData.dateOfBirth}`);
    doc.text(`Issued On: ${new Date().toLocaleDateString()}`);
    doc.moveDown();
    doc.text('This is to certify that the above information is true and correct.', { align: 'center' });

    doc.end();

    return filePath;
};

module.exports = {
    generateCertificate,
};