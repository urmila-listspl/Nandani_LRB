<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//GEN//","deletion_temp.xml");
	System.out.println(path);
%>


<html>
	<style type="text/css">
<!--
.style3 {font-family: Verdana, Arial, Helvetica, sans-serif}
-->
    </style>
	
<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<title>Temporary File Deletion</title>
		<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
		<script src="../js/deletion_temp.js"></script>
	</head>
	<body class="form_bgcolor" onLoad="doOnProgramLoad()">
		<form method="post" action="../../jsplib/commonSaveData.jsp" name="deletion_temp" id="deletion_temp">
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
			<center>
			<br>
			<br>
			<table>
			<tr>
			<td align="center">
				  <input type="button" id='deletetempfiles' value="Delete Temporary Files " class="for_largebutton_rerrange" onClick="deletetemp()">					<input type="hidden" name="usm_initials" id="usm_initials" value="<%=path%>"/>
			</td>
			</tr>
			<tr>
			<td align="center">
			<br>
				<label id="status"></label>
			<br>
			</td>
			</tr>
			<tr>
			<td>&nbsp;
			
			</td>
			</tr>
			</table>
		</center>
		<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
		<table id="hidden_tab" name="hidden_tab" style="display:none"></table>
		</form>
	</body>
</html>