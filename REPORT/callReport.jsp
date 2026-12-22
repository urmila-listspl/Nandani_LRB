<%@page contentType="text/html"%>
<%@page pageEncoding="UTF-8"%>
<%@page import="java.sql.*"%>
<%@page import= "java.io.*"%>
<%@page import= "java.util.*"%>
<%@page import= "java.lang.*"%>
<%@page import= "commonClasses.ReportProc"%>
<%@page import= "net.sf.jasperreports.engine.*"%> 
<%@page import= "net.sf.jasperreports.engine.export.*"%>
<%@page import= "net.sf.jasperreports.j2ee.servlets.*"%> 
<%@page import= "net.sf.jasperreports.engine.util.*"%>
<%@page import= "net.sf.jasperreports.engine.JRException.*"%>
<%@page import="net.sf.jasperreports.view.JasperViewer" %>
<%@page import="org.apache.commons.digester.*" %>
<%@page import="org.apache.commons.collections.*" %>
<%@page import="org.apache.commons.*" %>
<%@page import="java.text.SimpleDateFormat"%>
<%@page import="net.sf.jasperreports.engine.design.JRDesignStyle"%>

<%
		System.out.println("\n Start Of CallRecport.jsp");					
		String report_name=(String)request.getParameter("formObjectName");
		System.out.println("report_name--------"+report_name);		
		String path=(String)session.getAttribute("p_path");
		int pd=0;
		Connection cn=null;
		int seqno=0;
		String strFile = new String();
		String jrXmlName="";
		String moduleName="";
		String fstr ="";
		try
		{
			cn=(Connection)session.getAttribute("p_conn");
			path=path+"/REPORT";
			java.util.Map par= new java.util.HashMap();
			//par=null;
			JasperReport jr=null;
			JasperReport jr1=null;
		    	try
		    	{
				PreparedStatement ps1 = cn.prepareStatement("update sequences_mst_gen "+
									 " set sqm_curseqno = sqm_curseqno + 1 "+
									   " where sqm_name = 'PDFFILENM_SEQ' "+
									     " and sqm_module = 'GEN'");
				ps1.executeUpdate();
				PreparedStatement ps2 = cn.prepareStatement("select sqm_curseqno "+
									 " from sequences_mst_gen "+
								    " where sqm_name = 'PDFFILENM_SEQ' "+
								     " and sqm_module = 'GEN'");
				ResultSet rs2=ps2.executeQuery();
				if(rs2.next())
				{
					seqno = rs2.getInt(1);
					if(seqno==32000)
					{
						PreparedStatement ps3 = cn.prepareStatement("update sequences_mst_gen "+
											 " set sqm_curseqno = 0 "+
											   " where sqm_name = 'PDFFILENM_SEQ' "+
											 " and sqm_module = 'GEN'");
						ps3.executeUpdate();
					}
				}
				cn.commit();
			}
			catch(Exception ee)
			{
				System.out.println("\nException Occurs For Getting PDF File Name Sequence "+ee);
				seqno = 1;
			}
			if(report_name.equals("target_rec_analysis"))
			{
				moduleName="MAN";
				String person=request.getParameter("parent_cd"); 
				String asondt=request.getParameter("as_on_date");
				String str=path+"//"+moduleName;
				String pflg=request.getParameter("parent_sum");
				String tflg=request.getParameter("target_sum");
				String aflg=request.getParameter("acc_details");
				par.put("pflg",pflg);
				par.put("tflg",tflg);
				par.put("aflg",aflg);
				par.put("person",person);
				par.put("asondt",asondt);		
				par.put("SUBREPORT_DIR1",str+"//parentwise_summary_rpt.jrxml");
				if(tflg.equals("C"))
				{
					par.put("SUBREPORT_DIR2",str+"//custdetails_rpt.jrxml");
				}
				else
				{
					par.put("SUBREPORT_DIR2",str+"//prodwise_details_rpt.jrxml");
				}
				par.put("SUBREPORT_DIR3",str+"//accwise_details_rpt.jrxml");
				
				jrXmlName="target_rec_analysis.jrxml";
			}
			else if(report_name.equals("rec_portf_tagt_mst"))
			{
				moduleName="MAN";
				String aorc=request.getParameter("aorc");
				String rocd=request.getParameter("rocd");
				String custcd=request.getParameter("custcd");
				par.put("ro",rocd);
				System.out.println("aorc=="+aorc+"======="+"rocd=="+rocd);
				if(aorc.equals("A")) 
				{
					par.put("custcd",custcd);
					jrXmlName="recportftagt_acc_rpt.jrxml";
				}
				else if(aorc.equals("C")) 
				{
				//	par.put("asondt",date);
					jrXmlName="recportftagt_cust_rpt.jrxml";
				}								
			}
			if(report_name.equals("prepare_quotation"))
			{
				moduleName="MAN";
				String str=path+"//"+moduleName;
				String year=request.getParameter("qich_quoteyear"); 
				String no=request.getParameter("qich_quoteno");
				String company=request.getParameter("qich_companycd");
				System.out.println(str+"===="+year+"==="+no+"==="+company);
				par.put("qich_year",new java.lang.Integer(year));
				par.put("qich_no",new java.lang.Integer(no));
				par.put("company",company);
			
				jrXmlName="Proforma_Invoice_Quotation.jrxml";
			}
			else if(report_name.equals("delivery_note"))
			{
				moduleName="MAN";
				String ourinvyear=request.getParameter("ivh_ourinvyear"); 
				String ourinvno=request.getParameter("ivh_ourinvno");
				String comcd=request.getParameter("ivh_comcd");
				//String ivh_comcd=request.getParameter("ivh_comcd");
				String rptof=request.getParameter("rptof");
				//String str=path+"//"+moduleName;
				//System.out.println("str=="+str+"======="+parent+"   "+asondt+"   "+rptof+"   "+separate+" below===  "+below);
				System.out.println("report of="+rptof);
				if(rptof.equals("D"))
				{
					par.put("ivh_year",new java.lang.Integer(ourinvyear));
					par.put("ivh_no",ourinvno);
					par.put("ivh_comcd",comcd);
					//par.put("ivh_delchlnno",delchlnno);
					System.out.println("ivh_year="+ourinvyear);
					System.out.println("ivh_no="+ourinvno);
					System.out.println("comcd="+comcd);
					jrXmlName="Delivery_Challan.jrxml";
				}
				else if(rptof.equals("I"))
				{
					par.put("year",ourinvyear);
					par.put("no",ourinvno);
					par.put("comcd",comcd);
					//System.out.println("ivh_year="+ivh_year+" ivh_no="+ivh_no);
					jrXmlName="Invoice.jrxml";
				}
				else if(rptof.equals("V"))
				{
					par.put("year",new java.lang.Integer(ourinvyear));
					par.put("no",new java.lang.Integer(ourinvno));
					par.put("comcd",comcd);
					//System.out.println("ivh_year="+ivh_year+" ivh_no="+ivh_no);
					jrXmlName="vehicle_certificate.jrxml";
				}
				else if(rptof.equals("C"))
				{
					par.put("prm_invyear",new java.lang.Integer(ourinvyear));
					par.put("prm_invno",ourinvno);
					par.put("prm_comcd",comcd);
					//System.out.println("ivh_year="+ivh_year+" ivh_no="+ivh_no);
					jrXmlName="credit_note.jrxml";
				}
			}
			else if(report_name.equals("invoicecreation"))
			{
				moduleName="MAN";
				String ourinvyear=request.getParameter("ivh_ourinvyear"); 
				String ourinvno=request.getParameter("ivh_ourinvno");
				String comcd=request.getParameter("ivh_comcd");
				String str=path+"//"+moduleName;
				//System.out.println("str=="+str+"======="+parent+"   "+asondt+"   "+rptof+"   "+separate+" below===  "+below);
				par.put("year",ourinvyear);
				par.put("no",ourinvno);
				par.put("comcd",comcd);
					
				jrXmlName="Invoice.jrxml";
			}	
			System.out.println(" path = "+path+" moduleName = "+moduleName+" jrXmlName = "+jrXmlName);			
			jr = JasperCompileManager.compileReport(path+"//"+moduleName+"//"+jrXmlName);
			String rptType=(String)request.getParameter("rptType"); 
			if(rptType.equals("P"))
			{
			  fstr =report_name+"_"+seqno+".pdf";
			}
			else
			{
			  fstr =report_name+"_"+seqno+".xls";
			}
			String fstrHTML =report_name+"_"+seqno+"_html_files";
// Report create in PDF

			par.put("localenm",new java.lang.String((String)session.getAttribute("p_locale")));
			JasperPrint jp = JasperFillManager.fillReport(jr,par,cn);
		   /* if(rptType.equals("P"))
			{
			  	String TempHtml=path+"//TempHtml//"+fstr;
				System.out.println(" TempHtml = "+TempHtml);
				JRHtmlExporter e1= new  JRHtmlExporter();
				e1.setParameter(JRExporterParameter.CHARACTER_ENCODING, "UTF-8");
				e1.setParameter(JRExporterParameter.JASPER_PRINT, jp);	
				e1.setParameter(JRExporterParameter.JASPER_PRINT, jp);									
				e1.setParameter(JRExporterParameter.OUTPUT_FILE,(new File(TempHtml)));
				e1.setParameter(JRHtmlExporterParameter.HTML_HEADER,"      ");
                e1.exportReport();
				//File htmlFile = new File(strFile);
				//File htmlFiles = new File(path+fstrHTML);
				//htmlFile.deleteOnExit();
            }*/
			 if(rptType.equals("P"))
			{
				String TempHtml=path+"//TempHtml//"+fstr;
				System.out.println(" TempHtml = "+TempHtml);
				JRPdfExporter e1= new  JRPdfExporter();
				e1.setParameter(JRExporterParameter.JASPER_PRINT, jp);
				e1.setParameter(JRExporterParameter.OUTPUT_FILE,(new File(path+"//TempHtml//"+fstr)));
				e1.exportReport(); 
			}
			else
			{
			  String excelFile=path+"//TempExcel//"+fstr;
			  System.out.println(" excelFile = "+excelFile);
			  JRXlsExporter e1= new  JRXlsExporter();
			  e1.setParameter(JRExporterParameter.JASPER_PRINT, jp);
			  e1.setParameter(JRExporterParameter.OUTPUT_FILE,(new File(path+"//TempExcel//"+fstr)));
			  e1.exportReport();
			  
			  
			 
			 /* String command = "cmd /C start "+excelFile;                 
			  Runtime rt = Runtime.getRuntime();
			  Process pr = rt.exec(command);*/
			}
			System.out.println(" End Of CallRecport.jsp");					
			cn.commit();
		}
		catch(Exception e)
		{
			 System.out.println(e);
			 e.printStackTrace();
		}
%>
<%="#"+fstr%>