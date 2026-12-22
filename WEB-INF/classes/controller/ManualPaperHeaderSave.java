package controller;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Connection;


import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.RequestDispatcher;


import oxlistlib.*;

public class ManualPaperHeaderSave extends HttpServlet
{
	public void doGet(HttpServletRequest req, HttpServletResponse res)throws ServletException,IOException
	{
		doProcess(req,res);
	}
	public void doPost(HttpServletRequest req, HttpServletResponse res)throws ServletException,IOException
	{
		doProcess(req,res);
	}
	public void doProcess(HttpServletRequest req, HttpServletResponse res)throws ServletException,IOException
	{
		System.out.println("Enter in doProcess");
		RequestDispatcher disp = null;

		PreparedStatement ps=null;
		try
		{
			/*	Following 14 fields are in PAPERGEN_HDR_OEX table */
	/* 1 */	String code=req.getParameter("code");
	/* 2 */	String desc=req.getParameter("descrpt");
	/* 3 */	int month=Integer.parseInt(req.getParameter("exam_of"));
	/* 4 */	int year=Integer.parseInt(req.getParameter("exam_year"));
	/* 5 */	int course=Integer.parseInt(req.getParameter("cpart"));
	/* 6 */	int sub=Integer.parseInt(req.getParameter("subjct"));
	/* 7 */	int setNo=Integer.parseInt(req.getParameter("setno"));
	/* 8 */	int dur=Integer.parseInt(req.getParameter("dur"));
	/* 9 */	int totMarks=Integer.parseInt(req.getParameter("tot_mrks"));
	/* 10 */int passMarks=Integer.parseInt(req.getParameter("pass_mrks"));
	/* 11 */int mxMarks=Integer.parseInt(req.getParameter("max_mrks"));
	/* 12 *///String negMrkYN=req.getParameter("negYesNo");
	/* 13 *///String negMarks=req.getParameter("neg_mrks");
	/* 14 */String selType=req.getParameter("paper_select_type");
	/* 15 */String entUsr=req.getParameter("txtUser");	//from header.jsp
	/* 16 */String entDt=req.getParameter("txtdt");		//from header.jsp

			/*	No table for following fields	*/
			String topics[]=req.getParameterValues("topic");
			String policyYN[]=req.getParameterValues("enforce_policy");
			String isComprh[]=req.getParameterValues("compr_type");
			String keywrods=req.getParameter("kywrds");
			String diffculty[]=req.getParameterValues("dif_level");
			String qustType[]=req.getParameterValues("qustnype");
			String crtdDt=req.getParameter("crtddt");
			String txtcrtdDt=req.getParameter("txtcrtrdt");
			String prvExmNo=req.getParameter("prvexmno");
			String exmType=req.getParameter("exam_type");
			String mrkFilter[]=req.getParameterValues("marks");

			String isNew=req.getParameter("isNew");


			/*	To print on HTML Page
			out.write("<html><body>");
			out.write("<h2>Topioc:"+code+"<h2><br>");
			out.write("<h2>Description:"+desc+"<h2><br>");
			out.write("<h2>Month:"+month+":"+year+"<h2><br>");
			out.write("<h2>Course:"+course+"<h2><br>");
			out.write("<h2>Subject:"+sub+"<h2>");
			out.write("<h2>Set No:"+setNo+"<h2>");
			out.write("<h2>Total Marks:"+totMarks+"<h2>");

			out.write("<h2>Neg MArks:"+negMrkYN+"<h2>");
			out.write("<h2>Deduct:"+negMarks+"<h2>");

			out.write("<h2>Duration:"+dur+"<h2>");
			out.write("<h2>Max Marks:"+mxMarks+"<h2>");
			out.write("<h2>Passing Marks:"+passMarks+"<h2>");
			out.write("<h2>selType:"+selType+"<h2>");


			out.write("<h2>Topioc:"+topics+"<h2><br>");
			out.write("<h2>Enfore Policy:"+policyYN+"<h2><br>");
			out.write("<h2>Keywrods:"+keywrods+"<h2><br>");
			out.write("<h2>Diffculty Level:"+diffculty+"<h2><br>");
			out.write("<h2>Created On:"+crtdDt+"<h2><br>");
			out.write("<h2>Created Dt:"+txtcrtdDt+"<h2><br>");
			out.write("<h2>Not selected in Last Exam:"+prvExmNo+"<h2><br>");
			out.write("<h2>Exam Type:"+exmType+"<h2><br>");
			out.write("<h2>Marks Filters:"+mrkFilter+"<h2><br>");

			out.write("</body></html>");
			*/

			if(isNew.equals("Y"))
			{

				Connection con=oxlistlib.getOracleConnection();
											//			1			2			3				4				5			6				7				8				9				10				11				12			13			14
				ps=con.prepareStatement("insert into PAPERGEN_HDR_OEX(PGHX_CODE, PGHX_DESC, PGHX_EXAMMONTH, PGHX_EXAMYEAR, PGHX_COPRTCD, PGHX_SUBJECTCD, PGHX_TOTSETS, PGHX_TIMEINMIN, PGHX_TOTMARKS, PGHX_PASSINGMARKS, PGHX_MAXMARKS, PGHX_TYPE,PGHX_ENTUSER, PGHX_ENTDT) values(?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
				ps.setString(1,code);
				ps.setString(2,desc);
				ps.setInt(3,month);
				ps.setInt(4,year);
				ps.setInt(5,course);
				ps.setInt(6,sub);
				ps.setInt(7,setNo);
				ps.setInt(8,dur);
				ps.setInt(9,totMarks);
				ps.setInt(10,passMarks);
				ps.setInt(11,mxMarks);
				ps.setString(12,selType);
				ps.setString(13,entUsr);
				ps.setString(14,entDt);
				System.out.println(")))))))))))))))))))))))");
				int i = ps.executeUpdate();


				ps.close();
				con.close();

				System.out.println("@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

				if(i>0)
				{
					if(isComprh[0].equals("yes"))
					{
						disp = req.getRequestDispatcher("Comprehension_que_set.jsp");
						disp.forward(req, res);
					}
					else if(policyYN[0].equals("yes"))
					{
						disp = req.getRequestDispatcher("definepolicy.jsp");
						disp.forward(req, res);
					}
					else
					{
						disp = req.getRequestDispatcher("pprCrtnmanobjSaveFinalize.jsp");
						disp.forward(req, res);
					}
					/*res.setContentType("text/html");
					PrintWriter out=res.getWriter();
					out.write("<html><body>");
					out.write("<br><br><h2>Paper Header saved<h2>");
					out.write("</body></html>");*/
				}
				else
				{
					res.setContentType("text/html");
					PrintWriter out=res.getWriter();
					out.write("<html><body>");
					out.write("<br><br><h2>Error while Paper Header save<h2>");
					out.write("</body></html>");
				}

				System.out.println("#############################");
			}
			else if(isComprh[0].equals("yes"))
			{
				disp = req.getRequestDispatcher("Comprehension_que_set.jsp");
				disp.forward(req, res);
			}
			else if(policyYN[0].equals("yes"))
			{
				disp = req.getRequestDispatcher("definepolicy.jsp");
				disp.forward(req, res);
			}
			else
			{
				disp = req.getRequestDispatcher("pprCrtnmanobjSaveFinalize.jsp");
				disp.forward(req, res);
			}

		}catch(Exception e){
				//disp = req.getRequestDispatcher("error.jsp?program='ManualPaperHeaderSave'&msg="+e.getClass()+": "+e.getMessage());
				//disp.forward(req, res);
				res.setContentType("text/html");
				PrintWriter out=res.getWriter();
				out.write("<html><body>");
				out.write("Exception occured");
				out.write("</body></html>");
				System.out.println("****************");
				System.out.println(e.getMessage());
				//e.printStackTrace();
				System.out.println("****************");
			}
	}
}
