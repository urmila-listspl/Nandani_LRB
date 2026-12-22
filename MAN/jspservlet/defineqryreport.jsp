  <%	
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","defineqryreport.xml"); 
%>
<html>
<head>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
	<script src="../js/defineqryreport.js"></script>
	<link rel="stylesheet" href="../../csslib/common.css">
	<title> Single Table Generate And Execute Query</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form id="defineqryreport" name="defineqryreport" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<br>
	<div  mode="top" id="defineqryr" oninit="onTabInt()"  tabheight="25" tabstyle="winScarf" class="dhtmlxTabBar" imgpath="../../images/"  style="width:986px; height:700;" >
		<div id="fe_r" name="Generate Query" style="height:100%;width:100%" >
			<center>
			<table  class="for_tabledata_left">
				<tr>
							<td class="for_tabledata_right">
								<label id="lbl_drqmhdr_defid">Query ID</label>					
							</td>
							<td>
								<input name="drqmhdr_defid" id="drqmhdr_defid" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
							
								<label id="lbl_drqmhdr_defname">Name</label>		
								
								<input name="drqmhdr_defname" id="drqmhdr_defname"  class="largecodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
							</td>
					 
				</tr>
			</table>
			<table  class="for_tabledata_left">
				<tr>
							<td class="for_tabledata_right">
								<label id="lbl_drqmhdr_tablecode">Table Code</label>					
							</td>
							<td>
								<input name="drqmhdr_tablecode" id="drqmhdr_tablecode" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
							
								<label id="lbl_qrybddef_tablename">Table Name</label>		
								
								<input name="qrybddef_tablename" id="qrybddef_tablename"  disabled="disabled"  class="largecodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
							 <input type="button" value="Show Data"  id="showdata"  name="showdata" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="showvalue()"/>
						   </td>
						  
				</tr>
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
							 
					<td>
						<div id="defrepqrymaptlr" name="defrepqrymaptlr"  width="630" height="200" bordercolor="#CCCCCC">
						</div>
					</td>
				</tr>
			</table>
			<table>
				<tr>
					<td>
						<label id="lbl_drqmhdr_tlede"><b>Filter</b></label>					
					</td>
				</tr>
				<tr>	
					<td>
						<div id="datafiltermap" name="datafiltermap"  width="800" height="200" bordercolor="#CCCCCC">
						</div>
					</td>
				</tr>
			</table>
			<table>
				<tr>
					<td >
						<input type="button" value="Generate Query"  id="showqry"  name="showqry" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="showqrydata()"/>
					</td>
				</tr>
			</table>
			<table>
				
				<tr>
				 
					<td class="for_tabledata_right"> 
						<label id="lbl_drqmhdr_query">Query</label>	      
					</td>
				
					<td ><textarea rows="4" cols="90" name="drqmhdr_query" id="drqmhdr_query" readonly="readonly" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">	
					 </textarea>
					</td>
				</tr>
			</table>
			</center>
			<table align="right">
				<tr>
					
					<td><input type="button" value="Fetch Data"  id="fetch"  name="fetch" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="fetchqrydata()"/>
					</td>
				</tr>
			</table>

		</div>				
		<div id="gasdef" name="Group And Summary Definition" style="height:100%;width:100%" >
		</div>
		<div id="coursewise" name="Data" style="height:100%;width:100%" >
			<center>
				  <table>
							<tr>
								<td>
									<div id="cour" name="cour" width="800" height="500" bordercolor="#CCCCCC">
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