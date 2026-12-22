<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="sun.misc.BASE64Decoder"%>
<%@page import="java.io.File"%>;


<%
	String result="error";
	String base64data=request.getParameter("base64data");
	String filename=request.getParameter("filename");
	String path=(String) session.getAttribute("p_path");
	filename=path+"config/tempxml/"+filename;
	System.out.println(filename);
	try {
		BASE64Decoder decoder = new BASE64Decoder(); 
		byte[] scan_filedata_array =decoder.decodeBuffer(base64data);
		File file=new File(filename);
		FileOutputStream fos = new FileOutputStream(file); 
		fos.write(scan_filedata_array);
		fos.close();
	    result="success";
	}catch(Exception e) {}
%>
<%="#"+result%>