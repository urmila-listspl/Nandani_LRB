  <%	
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","queryexecutor.xml"); 
%>
<html>
<head>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
	<script src="../js/queryexecutor.js"></script>
	<script src="../js/commonValidate.js"></script>
	<link rel="stylesheet" href="../../csslib/common.css">
	<title>Query Executor</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form id="queryexecutor" name="queryexecutor" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<br>
	
	<div mode="top" id="defineqryr" oninit="onTabInt()"  tabheight="10" tabstyle="winScarf" class="dhtmlxTabBar" imgpath="../../images/"  style="width:1024px; height:500px;" >
		<div id="fe_r" name="Query Executor" style="height:100%;width:100%" >
			<center>
			<input type="hidden" id="proc_status"/>
			<table  class="for_tabledata_left">
				<tr>
					<td align="left">
						<label id="lbl_qrybddef_tablecode">Query ID</label>					
					</td>
					<td>
						<input name="drqmhdr_defid" id="drqmhdr_defid" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
					</td>
					<td align="left">				
						<label id="lbl_qrybddef_tablename">Name</label>		
					</td>
					<td>
						<input name="drqmhdr_defname" id="drqmhdr_defname"  class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"  readonly="readonly">
					</td>
				</tr>
				<tr>
					<td align="right">
						<label id="lbl_qrybddef_aliastablename">Query Alias Name</label>
					</td>
					<td align="right">
						<input name="drqmhdr_aliasname" id="drqmhdr_aliasname"  class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" readonly="readonly">				
					</td>
					<td align="right">
						<label id="lbl_qry_status">Query Status</label>	
					</td>
					<td>
						<input name="qry_status" id="qry_status" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">
					</td>
						<!--<label id="lbl_drqmhdr_query" >Query</label>		
						<input name="drqmhdr_query" id="drqmhdr_query"  class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">	-->	
					</td>
				</tr>
				
				<!--<tr>
					<td align="left">&nbsp;</td>
				</tr>-->
				
			</table>
			
				<%--<tr>
					<td>
						<input type="hidden" name="sdc_entby" id="sdc_entby">
						<input type="hidden" name="sdc_entdt" id="sdc_entdt">
						<input type="hidden" name="sdc_authby" id="sdc_authby">
						<input type="hidden" name="sdc_authdt" id="sdc_authdt">
						<input type="hidden" name="sdc_status" id="sdc_status" value="A">
					</td>	
				</tr>--%>
				
			<table>
				<tr>
					<td align="left">&nbsp;</td>
				</tr>
				<tr>
					<td align="left" bgcolor="#CCCCCC" >&nbsp;Filter Values</td>
				</tr>
				<tr>
					<td>
						<div id="datafiltermap" name="datafiltermap"  width="950" height="300" bordercolor="#CCCCCC">
						</div>
					</td>
				</tr>
			</table>
			
			<table>
				<tr>
					<td>
						<input type="button" value="Execute Query"  id="showdata"  name="showdata" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="executeQuery()"/>
					</td>
				</tr>
			</table>
			</center>
		</div>
		<div tabindex=-1 id="coursewise" name="Data" style="height:100%;width:100%" >
			<center>
				<table>
					<tr>
						<td>
							<div id="cour" name="cour" width="800px" height="400px" bordercolor="#CCCCCC">
							</div>
							<div id="pagingArea" name="pagingArea">
							</div>
						</td>
					</tr>
				</table>
			</center>
		</div>		  	  	 
	</div>
	<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
	<table id="hidden_tab" name="hidden_tab">
	</table>

	</form>
</body>
</html>