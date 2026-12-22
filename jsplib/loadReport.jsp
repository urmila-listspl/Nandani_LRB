<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="erp.ReportBuilder"%>
<%@page import="erp.ReportProc"%>
<%@page import="erp.QueryRpt_Proc"%>
<%@page import= "java.lang.Integer"%>
<%@page import= "net.sf.jasperreports.engine.*"%> 
<%@page import= "net.sf.jasperreports.engine.design.*"%> 
<%@page import= "net.sf.jasperreports.engine.export.*"%>
<%@page import= "net.sf.jasperreports.j2ee.servlets.*"%>
<%@page import= "net.sf.jasperreports.engine.util.*"%>
<%@page import= "net.sf.jasperreports.engine.JRException.*"%>
<%@page import="net.sf.jasperreports.view.JasperViewer" %>
<%@page import="org.apache.commons.digester.*" %>
<%@page import="org.apache.commons.digester.xmlrules.*" %>
<%@page import="org.apache.commons.digester.parser.*" %>
<%@page import="org.apache.commons.collections.*" %>
<%@page import="org.apache.commons.*" %>
<%@page import="org.apache.jsp.*" %>
<%!   static  int seq_no=1; %>
<%
    String fstr="asdf";	
    String rptOrQry=(String)request.getParameter("rptOrQry");
    String reportCode=(String)request.getParameter("reportCode");
    String reptfrm=(String)request.getParameter("reptfrm");
    String path=(String)session.getAttribute("p_path");
    String proc=(String)request.getParameter("proc");
    String module_name=(String)request.getParameter("module");
    System.out.println("///////reportCode---"+reportCode+"path---"+path+"----proc---"+proc);
    String formnm = new String();
    String res="";
    String prm_Arg[] = new String[100];
    String arg_Str = "";
    java.util.Map par= new java.util.HashMap();
    int i=0;
    try
    {
    Connection cn=(Connection)session.getAttribute("p_conn");
    if(reptfrm.equals("G"))
    {
          res = ReportBuilder.fetchReport(module_name,reportCode,cn,path,session.getId());
          res = res.trim();
    }
    else
    {
	    String rptParamString="select qrpm_prmid, qrpm_datatype  from queryrept_prmtl1_gen where  qrpm_qryorrpt='"+rptOrQry+"' and qrpm_prgid= '"+reportCode+"' and qrpm_module ='"+module_name+"' order by qrpm_dispseq";
	    PreparedStatement psParam = cn.prepareStatement(rptParamString);
	    ResultSet rsParam=psParam.executeQuery();
	    //int column_cnt=rsParam.getMetaData().getColumnCount();
	    String data[][]=new String[100][100];
	    String proc_param="";
	    System.out.println("-----proc---"+proc);		
	    if(!proc.equals("") && !proc.equals("nill"))
	    {
	    	QueryRpt_Proc.CallQueryRpt_Proc(proc,cn);
	    }
	    System.out.println("proc_param----->"+proc_param+"-------arg_Str------->"+arg_Str);
            if (rptOrQry.equals("R"))
            {
		    while(rsParam.next())
		    {
		      data[i][i]  =rsParam.getString(1);
		      String prmdatatype=rsParam.getString(2).toLowerCase();
		      if(prmdatatype.equals("varchar"))
			  prmdatatype="java.lang.String";
		      else if(prmdatatype.equals("number"))
			  prmdatatype="java.lang.Integer";
		      else if(prmdatatype.equals("real"))
			  prmdatatype="java.lang.Double";
		      else if(prmdatatype.equals("date"))
			  prmdatatype="java.lang.String";
		      else
			  prmdatatype="java.lang.String";
		       
		      //System.out.println(data[i][i]+i+"---"+prmdatatype);
		      data[i][i+1]=prmdatatype;
		      i++;
		    }
		    Enumeration parameterNames=request.getParameterNames();
		    while(parameterNames.hasMoreElements())
		    {
			String paramName=(String)parameterNames.nextElement();
			String dt=request.getParameter(paramName);
			for(int j=0;j<i;j++)
			{
			  if((data[j][j]).equals(paramName))
			    {
			      String parName=data[j][j];
			       if(data[j][j+1].equals("java.lang.String"))
				  par.put(parName,new java.lang.String(dt));
			       else if(data[j][j+1].equals("java.lang.Integer"))
				  par.put(parName,new java.lang.Integer(dt)); 
			       else if(data[j][j+1].equals("java.lang.Double"))
				  par.put(parName,new java.lang.Double(dt));
			       else
				  par.put(parName,new java.lang.String(dt));
			      if(data[j][j+1].equals("java.lang.Integer"))
				proc_param=proc_param+"Integer.parseInt(paramName) ,";
			      if(data[j][j+1].equals("java.lang.Double"))
				proc_param=proc_param+"Double.parseDouble(paramName) ,";
			      if(data[j][j+1].equals("java.lang.String"))
				proc_param=proc_param+""+paramName+",";
			    }
			}

		    }
        	res=reportCode+".jrxml";
		System.out.println("generated XML res -> "+res+"path--"+path);
		JasperDesign jasperDesign = JasperManager.loadXmlDesign(path+"//REPORT//"+module_name+"//"+res);
		jasperDesign.setLanguage("java");
		JasperReport jr = JasperManager.compileReport(jasperDesign);
		System.out.println("--par--"+par);
		JasperPrint jp = JasperFillManager.fillReport(jr,par,cn);
		JRPdfExporter e1= new  JRPdfExporter();
		//String fstr=res.replaceAll(".jrxml",".pdf");
		 fstr=res.substring(0,res.indexOf('.'));
		  fstr=fstr+"_"+session.getId()+"_"+seq_no+".pdf";
		  seq_no++;
		  System.out.println("Report File="+fstr);
		String fstrHTML =res+"_html_files";
		e1.setParameter(JRExporterParameter.JASPER_PRINT,jp);
		e1.setParameter(JRExporterParameter.OUTPUT_FILE,(new File(path+"//REPORT//TempHtml//"+fstr)));
		e1.exportReport(); 
		String strFile = path+"//REPORT//TempHtml//"+fstr;
		System.out.println(strFile);
		session.setAttribute("path",fstr);
	    }
	}	
    }
    catch(Exception e)
    {
        System.out.println(e.toString());
	res=res+e.toString();
	e.printStackTrace();	
    }
%>	
<script type="text/javascript">
	function tt123()
	{
		//alert(document.getElementById("hid_pth").value);
		alert("Processing Report");
		window.open(document.URL.substring(0,(document.URL.lastIndexOf('ERP')+3))+"/REPORT/TempHtml/"+"<%=fstr %>");
		location.replace(document.URL.substring(0,(document.URL.lastIndexOf('ERP')+3))+"/GEN/jspservlet/query_report_form_gen_frm.jsp?param=R&module="+document.getElementById("module_name").value);
	}
</script>
<body onLoad="tt123()">
	  <input type="hidden" name="hid_pth" id="hid_pth" value="<%=session.getAttribute("path")%>">
	  <input type="hidden" name="module_name" id="module_name" value="<%=request.getParameter("module")%>">
</body>