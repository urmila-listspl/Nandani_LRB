<%	
try
{
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//GEN//","rolemst_frm.xml");
}catch(Exception e){}
%>
<html>
<head>
<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
<link rel="stylesheet" type="text/css" href="../../csslib/common.css">
<script type="text/javascript" src="../js/rolemst_frm.js"></script>
<title>Role Entry</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form name="rolemst_frm" id="rolemst_frm" method="post" action="../../jsplib/commonSaveData.jsp">
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
			<center>
			<br>
			<br>
			<table>
			  <tr>
				<td  class="for_tabledata_right">
					<label id="lbl_rom_code">Code</label>
				</td>
				<td>
					<input name="rom_code" id="rom_code" type="text" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
				</td>
			 </tr>
			 <tr>
				<td  class="for_tabledata_right">
					<label id="lbl_rom_name">Name</label>
				</td>
				<td>
					<input name="rom_name" id="rom_name" type="text" class="nmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
					<input name="rom_entby" id="rom_entby" type="hidden">
					<input name="rom_entdt" id="rom_entdt" type="hidden"> 
					<input name="rom_authby" id="rom_authby" type="hidden">
					<input name="rom_authdt" id="rom_authdt" type="hidden">
					<input name="rom_entrystatus" id="rom_entrystatus" type="hidden" value="A">
				</td>
			  </tr>
			</table>
		</center>
		<br>
	  <jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
	  <table id="hidden_tab" name="hidden_tab">
	  </table>
   </form>
</body>
</html>