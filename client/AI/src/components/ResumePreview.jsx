import "../css/resumePreview.css";
import ReactMarkdown from 'react-markdown'
import { useRef } from "react";
import html2canvas from "html2canvas"
import  { jsPDF } from "jspdf"
import html2pdf from "html2pdf.js" 

function ResumePreview({generatedResume,loading,message}) {
  const resumeRef = useRef();
  const dowloadPdf = ()=>{
    /*  const canvas = await html2canvas(resumeRef.current)
     const imgdata = canvas.toDataURL("image/png")
     const pdf = new jsPDF("p","mm","a4");
     const pdfWidth = pdf.internal.pageSize.getWidth()
     const pdfHeight = pdf.internal.pageSize.getHeight()
     const margin = 10;

const imgWidth = pdfWidth - margin * 2;
const imgHeight = (canvas.height * imgWidth) / canvas.width;
     pdf.addImage(imgdata,"PNG",  margin,
  margin,
  imgWidth, 
  imgHeight)
     pdf.save("resume.pdf") */
     const elemet = resumeRef.current;
     const options ={
      margin :10,
      fileName: `${name}_CV.pdf`,
      image :{
        type:"jpeg",
        quality:1
      },
      html2canvas:{
        scale:2
      }, 
      jsPDF:{
        unit:"mm",
        format:"a4",
        orientation:"portrait"
      }
     }
     html2pdf().set(options).from(elemet).save()
  }
  return (
    <section className="resume-preview1">

      <div className="resume-content1" ref={resumeRef}>
        <h2>AI Resume</h2>

      {loading && <p>Loading...</p>}

        {!loading && generatedResume.length === 0 && (
          <p>No resume generated yet.</p>
        )}
      {generatedResume && (<ReactMarkdown>{generatedResume}</ReactMarkdown>)}
      {message && <p>{message}</p>}
      </div>
      {generatedResume && <div className="btn1"><button onClick={dowloadPdf}>Dowload PDf</button></div>}

    </section>
  );
}

export default ResumePreview;