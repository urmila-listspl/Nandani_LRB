<%	
try
{
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","lov_qry_id.xml");
}catch(Exception e){System.out.println(e.toString());} 
%>
<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<meta http-equiv="X-UA-Compatible" content="IE=edge" />
		<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
		<script src="../js/lov_qry_id.js"></script>
		<link rel="stylesheet" href="../../csslib/common.css">
		<title>Lov Query Id</title>
	</head>
	<center>
	<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form  method="post" action="../../jsplib/commonSaveData.jsp"  id="lov_qry_id" name="lov_qry_id">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<center>
	<br />
	<table>
		<tr> 
			<td class="for_tabledata_right">
			<label id="lbl_qry_id">Query ID</label>
			<td class="for_tabledata_left" colspan="6"><input type="text" name="qry_id" id="qry_id" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property" maxlength=200> 
			</td>
       </tr>
		<tr>
			<td  class="for_tabledata_right"><label id="lbl_qry_exe">Query</label></td>
			<td class="for_tabledata_left" colspan="6"><textarea name="qry_exe" cols="58" rows="4" wrap="ON" id="qry_exe"  class="textarea" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea></td>
		</tr>	
	</table>
	<table>
		<tr>
		<td  class="for_tabledata_left"><label id="lbl_cols" class="tables_heading"><b>Columns</b></label></td>
		<td class="for_tabledata_right"><input type="button" id="querylov_gen_Add" name="querylov_gen_Add" value="Add Row" onClick="addRow('querylov_gen')" class="for_smallbutton"></td>
		</tr>
		<tr>
			<td colspan="10" class="for_tabledata_left">											
				<div id="querylov_gen" name="querylov_gen" height="300px" width="555px"></div>											
				<div id="querylov_gen_PagingArea" name="querylov_gen_PagingArea"></div>
			</td>
		</tr>
	</table>
	<table>
		<tr class="for_tabledata_left">
			<td>
				<input name="qrdf_entryby" type="hidden" id="qrdf_entryby">
				<input name="qrdf_entrydate" type="hidden" id="qrdf_entrydate">
				<input name="qrdf_authby" type="hidden" id="qrdf_authby">
				<input name="qrdf_authdate" type="hidden" id="qrdf_authdate">
				<input name="qrdf_entrystatus" type="hidden" id="qrdf_entrystatus">
				<input name="qrdf_qrytorept" type="hidden" id="qrdf_qrytorept" value="Q">
			</td>
		</tr>
	</table>
	</center>
	<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
	<table id="hidden_tab"></table>
	</form>
	</body>
	</center>
</html>  
