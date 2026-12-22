<a href="dxl.jsp">Export to Excel</a>
<%
String Filename="dd.xls";

response.setContentType("application/vnd.ms-excel");
response.setHeader("Expires","01 Jan 1900");
response.setHeader("Content-Disposition", "attachment;filename="+Filename);
%>
