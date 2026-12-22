<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.awt.Desktop"%>
<%@page import="java.net.*"%>
<%@page import="java.applet.Applet"%>

<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="java.lang.*"%>
<%@page import="java.math.*"%>

<%@page import="commonClasses.reportInExcel"%>

<html>
<head>
<title>Report In Word</title>
</head>
	<body onLoad="">
		<table>
<%

	System.out.println(" start reportInExcel.jsp  ");
	response.getCharacterEncoding();
	response.setCharacterEncoding("UTF-8");
	String res="Success";
	String excelFileName="";
	String path=(String)session.getAttribute("p_path");
	try
	{
		String xmlFileName=request.getParameter("xmlFileName");
		if(xmlFileName==null || xmlFileName.trim().isEmpty())
		{
			throw new IllegalArgumentException("xmlFileName is required");
		}
		xmlFileName=xmlFileName.trim();
		int extensionIndex=xmlFileName.lastIndexOf('.');
		if(extensionIndex>=0 && ".csv".equalsIgnoreCase(xmlFileName.substring(extensionIndex)))
		{
			xmlFileName=xmlFileName.substring(0,extensionIndex)+".xml";
		}
		String columnTitle=request.getParameter("columnTitle");
		String columnSubTitle=request.getParameter("columnSubTitle");
		String columnWidth=request.getParameter("columnWidth");
		String alignStr=request.getParameter("alignStr");
		String frm_name=request.getParameter("frm_name");
		String paraValueList=request.getParameter("paraValueList");
		extensionIndex=xmlFileName.lastIndexOf('.');
		if(extensionIndex>=0 && ".xml".equalsIgnoreCase(xmlFileName.substring(extensionIndex)))
		{
			excelFileName=xmlFileName.substring(0,extensionIndex)+".xls";
		}
		else
		{
			excelFileName=xmlFileName;
		}
		System.out.println(" path:- "+path+"xmlFileName:-"+xmlFileName+"columnTitle:-"+columnTitle+"columnSubTitle:-"+columnSubTitle+"columnWidth:-"+columnWidth+"alignStr:-"+alignStr+"frm_name:-"+frm_name+"paraValueList:-"+paraValueList);
		res=commonClasses.reportInExcel.callReport(path,xmlFileName,excelFileName,columnTitle,columnSubTitle,columnWidth,alignStr,frm_name,paraValueList);
		res=excelFileName;
		System.out.println(" excelFileName====  "+res);
	}
	catch(Exception e)
	{
		System.out.println(e.toString());
		res="Error";
	}
	System.out.println(" end reportInExcel.jsp  ");
%>	
	<tr>
		<td>
		   <input id="docUrl" name="docUrl" type="hidden" value="<%=request.getParameter("docUrl")%>"/>
		   <input id="res" name="res" type="hidden" value="<%=res%>"/>
		   <input id="excelFileName" name="excelFileName" type="hidden" value="<%=excelFileName%>"/>
		</td>
	</tr>
	</table>
  </body>
</html>
<script type="text/javascript">
/*
  var resValue=res.value;
  var docUrlValue=docUrl.value;
  var filename=excelFileName.value;
  var pathval="../config/tempxml/"+filename;
  var view=window.open("","view","fullscreen=0");
  view.document.write("</head><body>");
  view.document.write("<a href='"+pathval+"' target=\"_self\"><font size='+5' color='red'>Download File</font> <BR>   "+filename+"</a>");
  view.document.write("</body></html>");
  view.window.resizeTo(400,300); 
  //view.document.write("<iframe src=\"http://docs.google.com/gview?url=\""+pathval+"&embedded=true></iframe>");
  if(docUrlValue!="null")
  {
  	location.replace(docUrlValue);
  }
  */
</script>

<%="#"+res%>