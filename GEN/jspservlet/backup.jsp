<%	
	try
	{
		String path=(String)session.getAttribute("p_path");
		String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//GEN//","backup.xml"); 
	}catch(Exception e){}
%>

<html>
<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
<link rel="stylesheet" href="../../csslib/common.css">
<head>
<script src="../js/backup.js"></script>
<title>Backup</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()" >
	<form method="post" action="../../jsplib/commonSaveData.jsp" name="backup" id="backup">
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
			<center>
				<table border="1px" bordercolor="#B1C3BE" align="center">
						<tr>
							<td align="center"> 
								<div id="dbbkp_hdr_gen"  height="180px" width="950px" align="center"  bordercolor="#CCCCCC"></div>
							</td>
						</tr>
				</table>
				<table align="center">
					<tr>
						<td><label id="lbl_bkppath">Path : <%=session.getAttribute("p_path")%></label></td>
						<td><input type="hidden" name="bkppath"  id="bkppath" class="nmordesc_property" value="<%=session.getAttribute("p_path")%>"></td>
						<!--<td><input type="file" name="bkp_browse" id="bkp_browse"></td>-->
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