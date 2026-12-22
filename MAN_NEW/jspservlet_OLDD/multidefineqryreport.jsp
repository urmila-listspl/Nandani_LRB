<%
  try
  {	
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","multidefineqryreport.xml"); 
  }
  catch(Exception e)
  {
		e.printStackTrace();
  }	
%>

<html>
<head>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
	<script src="../js/multidefineqryreport.js"></script>
	<script src="../js/commonValidate.js"></script>
	<link rel="stylesheet" href="../../csslib/common.css">
	<title>Build And Execute Report Using Query Builder</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()" >
	<form id="multidefineqryreport" name="multidefineqryreport" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<br>
	<div mode="top" id="defineqryr" oninit="onTabInt()"  tabheight="10" tabstyle="winScarf" class="dhtmlxTabBar" imgpath="../../images/"  style="width:1024px; height:500px;" >
					<div id="fe_r" name="Generate Query"  style="overflow:auto;height:100%;widht:100%;">
	<center>
	<table width="950">
			<tr>
				<td align="right" >
					<label id="lbl_drqmhdr_defid">Query ID</label>	
			  </td>
				<td align="left">			
					<input name="drqmhdr_defid" id="drqmhdr_defid" style="width:180px" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
			  </td>
				<td align="left">
				   	<label id="lbl_drqmhdr_defname">Name</label>		
			  </td>
			  <td align="left">
					<textarea name="drqmhdr_defname" id="drqmhdr_defname" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" rows="2" cols="56"></textarea>					
			  </td>
			  <td align="left">
					<label id="lbl_drqmhdr_aliasname">Alias</label>	
			  </td>
			  <td> 
					<input name="drqmhdr_aliasname" id="drqmhdr_aliasname" style="width:155px" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">		
					<input type="hidden" id="drqmhdr_entby"  name="drqmhdr_entby" value="<%=session.getAttribute("p_user_name")%>"/>
					<input type="hidden" id="drqmhdr_entdt"  name="drqmhdr_entdt" value="<%=session.getAttribute("p_login_date")%>"/>
					<input type="hidden" id="drqmhdr_enttdt" name="drqmhdr_enttdt" value="<%=session.getAttribute("p_login_date")%>"/>			
			  </td>
			</tr>
	</table>
	<table width='950'>
			<tr>			
				<td align="right" width="89">
						<label id="lbl_drqmhdr_querytype">Query Type</label>	
		      </td>
				<td align="left" width="180">		
						<select name="drqmhdr_querytype" id="drqmhdr_querytype"  class="largecodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
							<option value="OD">Only Details</option>
							<option value="OS">Only Summary</option>
							<option value="DS">Details With Group Summary</option>
						</select>						
	          </td>
				<td align="left" width="120">
						<label id="lbl_drqmhdr_groupcombt">Grouping Combination</label>
	          </td>
				<td align="left" width="335">		
						<select name="drqmhdr_groupcombt" id="drqmhdr_groupcombt"  style="width:335px" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">
							<option value="N">No Grouping</option>
							<option value="GC">Summary Of All Group Combination</option>
							<option value="HC">Summary Of All Hierachical Combination</option>
							<option value="GS">Summary As Per Grouping Sets</option>
							<option value="NC">Summary Of Plain Grouping With No Combination</option>
						</select>
			  </td>
				<td width="171">
					    <label id="lbl_drqmhdr_grandsum">Grand Summary Required</label>		
	          </td>
				<td width="23" align="left">		
						<input name="drqmhdr_grandsum" id="drqmhdr_grandsum" type="checkbox">					
	          </td>
			</tr>
	</table>
	<table width='950'>
			<tr>
			   <td align="right" width="89">
						<label id="lbl_drqmhdr_querytype">Table Type</label>
		       </td>			
			   <td width="180" align="left">
						<select name="drqmhdr_tabletype" id="drqmhdr_tabletype"  class="largecodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
							<option value="ST">Single Table</option>
							<option value="SQ">Single Query</option>
							<option value="MTQ">Multiple Table/Query</option>
						</select>						
		      </td>
			  <td align="left" width="50" style="display:none">
					    <label id="lbl_drqmhdr_tablecode">Code</label>		
			  </td>
				<td align="left" width="60" style="display:none">		
						<input name="drqmhdr_tablecode" id="drqmhdr_tablecode"  onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
			  </td>
			  <td align="left" width="35">
					   <label id="lbl_drqmhdr_tablealias">Alias</label>	
			  </td>
			  <td align="left" width="200">	   
					   <input name="drqmhdr_tablealias" id="drqmhdr_tablealias"  style="width:200px"  onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
			  </td>
			  <td align="left" width="25">
					   <label id="lbl_qrybddef_tablename">Title</label>	
			  </td>
			  <td align="left" width="375">	   
					   <input name="qrybddef_tablename" id="qrybddef_tablename"  style="width:375px" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">					
			  </td>
			</tr>
	</table>
	<table width='950'>
			<tr>
				<td align='right' width='90'>
					   <label id="lbl_drqmhdr_savestatus">Save Status</label>
				</td>
				<td align='left' width='180'>	   	
					   <input name="drqmhdr_savestatusd" id="drqmhdr_savestatusd"  style="width:180px" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">		
				</td>
				<td>
						<label id="lbl_hotkeyinfo" style="font:bold;text-decoration:underline">Use HotKey:F10:-Save And Resume And CTRL+X:-Delete Row</label>
						<input type='hidden' id='drqmhdr_savestatus' name='drqmhdr_savestatus'/>
						<input type='hidden' id='drqmhdr_querystatus' name='drqmhdr_querystatus'/>
				</td>
				<td align='left' width='80'>
					   <label id="lbl_drqmhdr_querystatus">Query Status</label>	
				</td>
				<td align='left' width='158'>	   
					   <input name="drqmhdr_querystatusd" id="drqmhdr_querystatusd"  style="width:158px" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">					
				</td> 
				
			</tr>
	</table>
	<table width="950">
			<tr>
				<td align='left'>
					   <label id="lbl_tabledefinition" style="font:bold">Table Definition</label>	
				</td>
				<td align='right'>
					<table>
						   <tr>
								<td>
								   <input name="add_new" id="add_new" type="button" disabled="disabled"
								   value="Add Row" class="for_smallbutton"  onClick="repqry_tbljoincondAddRow()" />
						 
								</td>
								<td>
									   <input name="gquery" id="gquery" type="button" 
									   value="Generate Query" class="for_largebutton"  onClick="showqrydata()"/>
								</td>
								<td>
									   <input name="equery" id="equery" type="button" value="Execute Query" class="for_largebutton"   onClick="exeqrydata()"/>
								</td>
								<td>
									   <input name="copy_query" id="copy_query" type="button" value="Copy Query" class="for_largebutton"   onClick="copyqrydata()"/>
								</td>
							</tr>	
					</table>		
				</td>
			</tr>
	</table>
	<table>
	        <tr> 
				<td>
					<div id="repqry_tbljoincond" name="repqry_tbljoincond"  width="950px" height="160px" bordercolor="#CCCCCC" style='display:none'>
					</div>
			   </td>
		    </tr>
    </table>
	<table width="950">
			<tr>
				<td align='left'>
					   <label id="lbl_fielddefinition" style="font:bold">Field Definition</label>	
				</td>
				<td align="center">
					   <label id="lbl_saveandresume1" style="font:bold;text-decoration:underline">Use Save And Resume Button/Use HotKey:F10-Save And Resume And CTRL+X:-Delete Row</label>
				</td>
				<td align='right'>
					<table>
							<tr>
								<td>
									<input type="button" value="Expression Builder"  id="expbuild"  name="expbuild" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)" onClick="callExpressionBuilder()"/>
								</td>					
								<td>
									<input type="button" value="Load All Columns"  id="ldacol"  name="ldacol" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"  onClick="showvalue()"/>
								</td>	
								<td>
									<input type="button" value="Add New"  id="a_new"  name="a_new" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="qrymaptlr_AddRow()"/>
								</td>
							</tr>
					</table>
				</td>
			</tr>
	</table>
	<table width="950">
			<tr> 
				<td>
					<div id="defrepqrymaptlr" name="defrepqrymaptlr"  width="950px" height="320px" bordercolor="#CCCCCC">
					</div>
			   </td>
		    </tr>
    </table>
	<table width="950">
				<tr>
					<td align='left'>
						   <label id="lbl_fielddefinition" style="font:bold">Filter Definition</label>	
					</td>
					<td align="center">
					   <label id="lbl_saveandresume2" style="font:bold;text-decoration:underline">Use Save And Resume Button/Use HotKey:F10-Save And Resume And CTRL+X:-Delete Row</label>
					</td>
					<td align='right'>
						  <table>
						  		<tr>
									<td>
											<input type="button" value="Expression Builder"  id="expbuild"  name="expbuild" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)" onClick="callExpressionBuilder()"/>
									</td>
									<td>
											<input type="button" value="Add Row"  id="add_row"  name="add_row" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="datafilter_AddRow()"/>
									</td>				
								</tr>	
						  </table>	
					</td>
				</tr>
	 </table>
	
	 <table>
			 <tr>	
				<td>
					<div id="datafiltermap" name="datafiltermap"  width="950px" height="160px" bordercolor="#CCCCCC">
					</div>
				</td>
			 </tr>
			 
	  </table>
	  <table width="950">
	  		 <tr align="left">
			 	<td>
						<label id="lbl_extracond">Extra Condition(Not To Be Used As Input Parameter During Query Execution)</label>
						<textarea rows="4" cols="115" name="drqmhdr_extracond" id="drqmhdr_extracond"  onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea>	
			 		 	
				</td>
			 </tr>
	  </table>		 
	  <table width="950">
	  		<tr>
				<td align='left'>
						<label id="lbl_groupdefinition" style="font:bold">Grouping Definition</label>
				</td>
				<td align='right'>
					<table>		
							<tr>
								<td>
										<input type="button" value="Add Row"  id="addrow_gs"  name="addrow_gs" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)" onClick="addrow_togs()"disabled="disabled"/>
								</td>
							</tr>
			    	</table>
				</td>
			</tr>
	   </table>
	   
	  <table>
			<tr> 
				<td>
					<div id="groupingsets" name="groupingsets"  width="950px" height="160px" bordercolor="#CCCCCC" style='display:none'>
					</div>
			   </td>
		    </tr>
     </table>
	  <table width="950" align="center">
	  
	  		<tr>
				<!-- <td>
 							<label id="lbl_drqmhdr_querystatus">Query Status</label>	
							<input name="drqmhdr_querystatus" id="drqmhdr_querystatus"  class="largecodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">
				 </td>-->
				 <td>
				 			<input type="button" value="Generate Query"  id="showqry"  name="showqry" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="showqrydata()"/>
				 </td>
				<input type="hidden" name="tablenamelist" id="tablenamelist">
				<input type="hidden" name="querynamelist" id="querynamelist">
			</tr>
	  		  <!-- <tr>
					 <td align="left">
							<input type="button" value="Generate Query"  id="showqry"  name="showqry" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="showqrydata()"/>
					 </td>
					 <td align="right"><textarea rows="4" cols="90" name="drqmhdr_query" id="drqmhdr_query" readonly="readonly" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">	
						 </textarea>
					 </td>
			  </tr>
			  <tr >
			  		 <td>
					 </td>
					 <td align='right'>
					 		<textarea rows="4" cols="90" name="drqmhdr_query2" id="drqmhdr_query2" readonly="readonly" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">	
						 	</textarea>
					 </td>			  		
			  </tr>
			  <tr >
			  		 <td>
					 </td>	
					 <td align='right'>
					 		<textarea rows="4" cols="90" name="drqmhdr_query3" id="drqmhdr_query3" readonly="readonly" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">	
						 	</textarea>
					 </td>			  		
			  </tr> 
			  <tr >
			  		 <td>
					 		<input type="button" value="Show Errors"  id="showerrors"  name="showerrors" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="showqrydata()"/>
					 </td>	
					 <td align='right'>
					 		<textarea rows="4" cols="90" name="drqmhdr_errors" id="drqmhdr_errors" readonly="readonly" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">	
						 	</textarea>
					 </td>			  		
			  </tr> -->
			  
	  </table>
	 <!-- <table>
			  <tr>
			  	<td class="for_tabledata_right"> 
			    	<label id="lbl_drqmhdr_query">Query</label>	      
				</td>
				<td><textarea rows="4" cols="90" name="drqmhdr_query" id="drqmhdr_query" readonly="readonly" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">	
			 		 </textarea>
				</td>
			  </tr>
	  </table>-->
	
		<table>
				<!--<tr>
				 <td>
 							<label id="lbl_drqmhdr_querystatus">Query Status</label>	
							<input name="drqmhdr_querystatus" id="drqmhdr_querystatus"  class="largecodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">
				 </td>
				 <td>
				 			<input type="button" value="Execute Query"  id="equery"  name="equery" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="fetchqrydata()"/>
				 </td>
				<input type="hidden" name="tablenamelist" id="tablenamelist">
				<input type="hidden" name="querynamelist" id="querynamelist">
				</tr>-->
		</table>
	
	</center>
		</div>				

		<div id="coursewise" name="Data" style="height:100%;width:100%;" >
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