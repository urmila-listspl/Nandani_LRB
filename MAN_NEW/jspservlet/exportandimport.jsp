<%@page contentType="text/html" pageEncoding="UTF-8"%>

<%	
	try
	{
		String path=(String)session.getAttribute("p_path");
		System.out.println("Path:-"+path);
		String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","exportandimport.xml"); 
	}
	catch(Exception e){e.printStackTrace();}
%>
<html>
<head>
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Export And Import</title>
	<script src="../js/exportandimport.js"></script>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form id="exportandimport" name="exportandimport" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<br>
	<center>
	<table width="986px">
		<tr>
		  <td align="left"><label id="lbl_exportnote" style="color:red;">Note 1:- After Export, File Is Created To This Path : \Apache_LRB\webapps\LRB\QUERY\</label></td>	
		</tr>
		<tr>
		  <td align="left"><label id="lbl_importnote" style="color:red;">Note 2:- Before Import, File Must Present To This Path : \Apache_LRB\webapps\LRB\QUERY\</label></td>	
		</tr>
	</table>
	<table width="986px">
		<tr>
			<td align="left"><label id="lbl_selecttypeofoperation">Select Export/Import To Perform</label>
				<select name="typeofoperation" id="typeofoperation"  style="width:95px" onFocus="doOnFieldFocus(this)" onChange="doOnMyFieldChange(this);">
					<option value="et" selected="selected">Export</option>
					<option value="it">Import</option>
				</select>
			</td>
		</tr>
	</table>
	<table width="986px">
		<tr>
		  <td width="150"><label id="lbl_exportqueryid">Query Id To Export</label></td>			
		  <td width="135"><input type="text" name="exportqueryid" id="exportqueryid" style="width:145px" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></td>			
		  <td style="width:395px"><input type="text" name="exportQueryName" id="exportQueryName" style="width:355px" disabled="disabled"></td>			
		  <td><input type="button" name="export" id="export" onClick="dataExport()" style="width:100px" value="Export Data"></td>
		</tr>
	</table>
	<table width="986px">
		<tr>
		  <td width="150"><label id="lbl_importQueryId">New Query Id To Import</label></td>			
			<td width="135"><input type="text" name="importQueryId" id="importQueryId" style="width:145px"  onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" ></td>	
			<td style="width:395px"><label id="lbl_importFileName">File Name</label>
		  <input type="text" name="importFileName" id="importFileName" style="width:290px"  onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" ></td>
		  <td><input type="button" name="import" id="import" onClick="dataImport()" style="width:100px" value="Import Data"  onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" ></td>
		</tr>
	</table>
	<table width="986px">
		<tr>
		  <td align="left"><label id="lbl_exportimportmessage" style="color:red;"></label></td>	
		</tr>
	</table>
	</center>
	<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
	<table id="hidden_tab" name="hidden_tab">
	</table>

	</form>
</body>
</html>